import { signup } from "@/app/(auth)/sign-up/actions";
import SignUpPage from "@/app/(auth)/sign-up/page";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";

// Mock the server action
jest.mock("@/app/(auth)/sign-up/actions", () => ({
  signup: jest.fn(),
}));

// Mock the toast notifications
jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// Mock next/link
jest.mock("next/link", () => {
  const MockedLink = ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => {
    return <a href={href}>{children}</a>;
  };
  MockedLink.displayName = "MockedLink";
  return MockedLink;
});

describe("SignUpPage", () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it("renders the sign-up form correctly", () => {
    // Arrange
    render(<SignUpPage />);

    // Assert
    expect(
      screen.getByRole("heading", { name: /create an account/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create account/i })
    ).toBeInTheDocument();
  });

  it("submits the form with valid data and shows success toast", async () => {
    // Arrange
    (signup as jest.Mock).mockResolvedValue({
      error: false,
      message: "Success!",
    });
    render(<SignUpPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "John Doe" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: "password123" },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: "password123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    // Assert
    await waitFor(() => {
      expect(signup).toHaveBeenCalledWith({
        fullName: "John Doe",
        email: "test@example.com",
        password: "password123",
        confirmPassword: "password123",
      });
    });
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Success!");
    });
  });

  it("shows an error toast when signup fails", async () => {
    // Arrange
    (signup as jest.Mock).mockResolvedValue({
      error: true,
      message: "Signup failed",
    });
    render(<SignUpPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "John Doe" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: "password123" },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: "password123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    // Assert
    await waitFor(() => {
      expect(signup).toHaveBeenCalled();
    });
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Signup failed");
    });
  });

  it("displays validation errors for invalid data", async () => {
    // Arrange
    render(<SignUpPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Jo" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "invalid-email" },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: "short" },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: "different" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    // Assert
    await waitFor(() => {
      expect(
        screen.getByText(/full name must be at least 3 characters/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/please enter a valid email address/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/password must be at least 8 characters long/i)
      ).toBeInTheDocument();
      expect(screen.getByText(/passwords don't match/i)).toBeInTheDocument();
    });
    expect(signup).not.toHaveBeenCalled();
  });
});
