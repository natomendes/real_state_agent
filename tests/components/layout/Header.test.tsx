import Header from "@/components/layout/Header";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";

// Mock the UserNav component as we are testing the Header in isolation.
// UserNav has its own dedicated test file.
jest.mock("@/components/layout/UserNav", () => ({
  UserNav: () => <div data-testid="user-nav-mock" />,
}));

describe("Header", () => {
  it("renders the header with the title and the UserNav component", () => {
    // Arrange
    render(<Header />);

    // Assert
    expect(
      screen.getByRole("heading", { name: /sales assistant/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId("user-nav-mock")).toBeInTheDocument();
  });
});
