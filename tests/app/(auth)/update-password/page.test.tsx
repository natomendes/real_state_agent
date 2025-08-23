import { updatePassword } from "@/app/(auth)/update-password/actions";
import UpdatePasswordPage from "@/app/(auth)/update-password/page";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";

// Mock the server action
jest.mock("@/app/(auth)/update-password/actions", () => ({
  updatePassword: jest.fn(),
}));

// Mock the toast notifications
jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

describe("UpdatePasswordPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the update password form correctly", () => {
    // Arrange
    render(<UpdatePasswordPage />);

    // Assert
    expect(
      screen.getByRole("heading", { name: /update password/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/^new password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm new password/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /update password/i })
    ).toBeInTheDocument();
  });

  it("submits the form with valid data", async () => {
    // Arrange
    (updatePassword as jest.Mock).mockResolvedValue(null); // Successful update redirects
    render(<UpdatePasswordPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/^new password$/i), {
      target: { value: "newpassword123" },
    });
    fireEvent.change(screen.getByLabelText(/confirm new password/i), {
      target: { value: "newpassword123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update password/i }));

    // Assert
    await waitFor(() => {
      expect(updatePassword).toHaveBeenCalledWith({
        password: "newpassword123",
        confirmPassword: "newpassword123",
      });
    });
  });

  it("shows an error toast when password update fails", async () => {
    // Arrange
    (updatePassword as jest.Mock).mockResolvedValue({
      error: true,
      message: "Update failed",
    });
    render(<UpdatePasswordPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/^new password$/i), {
      target: { value: "newpassword123" },
    });
    fireEvent.change(screen.getByLabelText(/confirm new password/i), {
      target: { value: "newpassword123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update password/i }));

    // Assert
    await waitFor(() => {
      expect(updatePassword).toHaveBeenCalled();
    });
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Update failed");
    });
  });

  it("displays validation errors for invalid data", async () => {
    // Arrange
    render(<UpdatePasswordPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/^new password$/i), {
      target: { value: "short" },
    });
    fireEvent.change(screen.getByLabelText(/confirm new password/i), {
      target: { value: "different" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update password/i }));

    // Assert
    await waitFor(() => {
      expect(
        screen.getByText(/password must be at least 8 characters long/i)
      ).toBeInTheDocument();
      expect(screen.getByText(/passwords don't match/i)).toBeInTheDocument();
    });
    expect(updatePassword).not.toHaveBeenCalled();
  });
});
