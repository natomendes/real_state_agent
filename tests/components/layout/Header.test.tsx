import { signout } from "@/app/(auth)/sign-in/actions";
import Header from "@/components/layout/Header";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

// Mock the server action
jest.mock("@/app/(auth)/sign-in/actions", () => ({
  signout: jest.fn(),
}));

describe("Header", () => {
  it("renders the header and sign-out button", () => {
    // Arrange
    render(<Header />);

    // Assert
    expect(
      screen.getByRole("heading", { name: /sales assistant/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign out/i })
    ).toBeInTheDocument();
  });

  it("calls the signout action when the button is clicked", async () => {
    // Arrange
    render(<Header />);

    // Act
    fireEvent.click(screen.getByRole("button", { name: /sign out/i }));

    // Assert
    await waitFor(() => {
      expect(signout).toHaveBeenCalled();
    });
  });
});
