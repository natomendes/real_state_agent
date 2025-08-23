import { sendResetPasswordEmail } from "@/app/(auth)/forgot-password/actions";
import ForgotPasswordPage from "@/app/(auth)/forgot-password/page";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";

// Mock the server action
jest.mock("@/app/(auth)/forgot-password/actions", () => ({
  sendResetPasswordEmail: jest.fn(),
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

describe("ForgotPasswordPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the forgot password form correctly", () => {
    // Arrange
    render(<ForgotPasswordPage />);

    // Assert
    expect(
      screen.getByRole("heading", { name: /forgot password/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /send reset link/i })
    ).toBeInTheDocument();
  });

  it("submits the form with a valid email and shows success toast", async () => {
    // Arrange
    (sendResetPasswordEmail as jest.Mock).mockResolvedValue({
      error: false,
      message: "Email sent!",
    });
    render(<ForgotPasswordPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send reset link/i }));

    // Assert
    await waitFor(() => {
      expect(sendResetPasswordEmail).toHaveBeenCalledWith({
        email: "test@example.com",
      });
    });
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Email sent!");
    });
  });

  it("shows an error toast when email sending fails", async () => {
    // Arrange
    (sendResetPasswordEmail as jest.Mock).mockResolvedValue({
      error: true,
      message: "Failed to send email",
    });
    render(<ForgotPasswordPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send reset link/i }));

    // Assert
    await waitFor(() => {
      expect(sendResetPasswordEmail).toHaveBeenCalled();
    });
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Failed to send email");
    });
  });

  it("displays a validation error for an invalid email", async () => {
    // Arrange
    render(<ForgotPasswordPage />);

    // Act
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "invalid-email" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send reset link/i }));

    // Assert
    await waitFor(() => {
      expect(
        screen.getByText(/please enter a valid email address/i)
      ).toBeInTheDocument();
    });
    expect(sendResetPasswordEmail).not.toHaveBeenCalled();
  });
});
