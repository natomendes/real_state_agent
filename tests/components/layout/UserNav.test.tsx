import { UserNav } from "@/components/layout/UserNav";
import { getCurrentUser, signOut } from "@/lib/dal/auth";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";

// Mock the DAL functions
jest.mock("@/lib/dal/auth", () => ({
  getCurrentUser: jest.fn(),
  signOut: jest.fn(),
}));

// Mock UI components to simplify testing and avoid portal/async issues
jest.mock("@/components/ui/avatar", () => ({
  Avatar: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="avatar">{children}</div>
  ),
  AvatarImage: ({ src, alt }: { src?: string; alt: string }) => (
    <img src={src} alt={alt} />
  ),
  AvatarFallback: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  ),
}));

jest.mock("@/components/ui/dropdown-menu", () => ({
  DropdownMenu: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuTrigger: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuLabel: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuSeparator: () => <hr />,
  DropdownMenuGroup: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuItem: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

describe("UserNav", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderComponent = async () => {
    // Since UserNav is an async component, we resolve it before rendering
    const UserNavResolved = await UserNav();
    render(UserNavResolved);
  };

  it("renders user email and avatar correctly", async () => {
    // Arrange
    (getCurrentUser as jest.Mock).mockResolvedValue({
      email: "test@example.com",
      user_metadata: { avatar_url: "http://example.com/avatar.png" },
    });

    // Act
    await renderComponent();

    // Assert
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
    const avatarImage = screen.getByAltText("Avatar");
    expect(avatarImage).toHaveAttribute("src", "http://example.com/avatar.png");
  });

  it("renders initials when avatar image is not available", async () => {
    // Arrange
    (getCurrentUser as jest.Mock).mockResolvedValue({
      email: "test@example.com",
      user_metadata: {},
    });

    // Act
    await renderComponent();

    // Assert
    expect(screen.getByText("TE")).toBeInTheDocument();
  });

  it("calls signout when the sign out button is clicked", async () => {
    // Arrange
    (getCurrentUser as jest.Mock).mockResolvedValue({
      email: "test@example.com",
      user_metadata: {},
    });
    await renderComponent();

    // Act
    const signOutButton = screen.getByRole("button", { name: /sign out/i });
    fireEvent.click(signOutButton);

    // Assert
    expect(signOut).toHaveBeenCalled();
  });

  it("renders fallback when user is not available", async () => {
    // Arrange
    (getCurrentUser as jest.Mock).mockResolvedValue(null);

    // Act
    await renderComponent();

    // Assert
    expect(screen.getByText("U")).toBeInTheDocument();
  });
});
