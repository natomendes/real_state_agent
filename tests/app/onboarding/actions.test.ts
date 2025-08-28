import { createOrganizationAction } from "@/app/onboarding/actions";
import { createInitialMember } from "@/lib/dal/members";
import { createOrganization } from "@/lib/dal/organizations";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

jest.mock("@/lib/dal/members", () => ({
  createInitialMember: jest.fn(),
}));

jest.mock("@/lib/dal/organizations", () => ({
  createOrganization: jest.fn(),
}));

jest.mock("@/utils/supabase/server", () => ({
  createClient: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  redirect: jest.fn(),
}));

const mockSupabase = {
  auth: {
    getUser: jest.fn(),
  },
};

describe("createOrganizationAction", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (createClient as jest.Mock).mockResolvedValue(mockSupabase);
  });

  it("should redirect to /sign-in if user is not authenticated", async () => {
    // Arrange
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user: null } });

    // Act
    await createOrganizationAction({ organizationName: "Test Org" });

    // Assert
    expect(redirect).toHaveBeenCalledWith("/sign-in");
  });

  it("should create an organization and initial member, then redirect to /dashboard", async () => {
    // Arrange
    const user = { id: "user-123" };
    const organization = { id: "org-123", name: "Test Org" };
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user } });
    (createOrganization as jest.Mock).mockResolvedValue(organization);

    // Act
    await createOrganizationAction({ organizationName: "Test Org" });

    // Assert
    expect(createOrganization).toHaveBeenCalledWith(
      { organizationName: "Test Org" },
      user.id
    );
    expect(createInitialMember).toHaveBeenCalledWith(organization.id, user.id);
    expect(redirect).toHaveBeenCalledWith("/dashboard");
  });

  it("should return an error if organization creation fails", async () => {
    // Arrange
    const user = { id: "user-123" };
    const errorMessage = "Failed to create organization";
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user } });
    (createOrganization as jest.Mock).mockRejectedValue(
      new Error(errorMessage)
    );

    // Act
    const result = await createOrganizationAction({
      organizationName: "Test Org",
    });

    // Assert
    expect(result).toEqual({
      error: true,
      message: errorMessage,
    });
    expect(redirect).not.toHaveBeenCalled();
  });

  it("should return an error if initial member creation fails", async () => {
    // Arrange
    const user = { id: "user-123" };
    const organization = { id: "org-123", name: "Test Org" };
    const errorMessage = "Failed to create member";
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user } });
    (createOrganization as jest.Mock).mockResolvedValue(organization);
    (createInitialMember as jest.Mock).mockRejectedValue(
      new Error(errorMessage)
    );

    // Act
    const result = await createOrganizationAction({
      organizationName: "Test Org",
    });

    // Assert
    expect(result).toEqual({
      error: true,
      message: errorMessage,
    });
    expect(redirect).not.toHaveBeenCalled();
  });
});
