import { createOrganizationAction } from "@/app/onboarding/actions";
import OnboardingPage from "@/app/onboarding/page";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";

// Mock the server action
jest.mock("@/app/onboarding/actions", () => ({
  createOrganizationAction: jest.fn(),
}));

// Mock the toast notifications
jest.mock("sonner", () => ({
  toast: {
    error: jest.fn(),
  },
}));

describe("OnboardingPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the onboarding form correctly", () => {
    // Arrange
    render(<OnboardingPage />);

    // Assert
    expect(
      screen.getByRole("heading", { name: /create your organization/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/organization name/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create organization/i })
    ).toBeInTheDocument();
  });

  it("submits the form with a valid organization name", async () => {
    // Arrange
    (createOrganizationAction as jest.Mock).mockResolvedValue(null); // Successful creation redirects
    render(<OnboardingPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/organization name/i), {
      target: { value: "My New Org" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /create organization/i })
    );

    // Assert
    await waitFor(() => {
      expect(createOrganizationAction).toHaveBeenCalledWith({
        organizationName: "My New Org",
      });
    });
  });

  it("shows an error toast when organization creation fails", async () => {
    // Arrange
    (createOrganizationAction as jest.Mock).mockResolvedValue({
      error: true,
      message: "Creation failed",
    });
    render(<OnboardingPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/organization name/i), {
      target: { value: "My New Org" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /create organization/i })
    );

    // Assert
    await waitFor(() => {
      expect(createOrganizationAction).toHaveBeenCalled();
    });
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Creation failed");
    });
  });

  it("displays a validation error for a short organization name", async () => {
    // Arrange
    render(<OnboardingPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/organization name/i), {
      target: { value: "A" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /create organization/i })
    );

    // Assert
    await waitFor(() => {
      expect(
        screen.getByText(/organization name must be at least 3 characters/i)
      ).toBeInTheDocument();
    });
    expect(createOrganizationAction).not.toHaveBeenCalled();
  });
});
