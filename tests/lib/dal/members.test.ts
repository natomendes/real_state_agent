import {
  createInitialMember,
  isMemberOfAnyOrganization,
} from "@/lib/dal/members";
import { createClient } from "@/utils/supabase/server";

jest.mock("@/utils/supabase/server", () => ({
  createClient: jest.fn(),
}));

const mockSupabase = {
  from: jest.fn().mockReturnThis(),
  select: jest.fn().mockReturnThis(),
  eq: jest.fn().mockReturnThis(),
  single: jest.fn(),
  insert: jest.fn(),
  limit: jest.fn(),
};

describe("members DAL", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (createClient as jest.Mock).mockReturnValue(mockSupabase);
  });

  describe("createInitialMember", () => {
    it("should create an initial member with the admin role", async () => {
      // Arrange
      const organizationId = "org-123";
      const userId = "user-123";
      const adminRole = { id: "role-admin-123" };
      mockSupabase.single.mockResolvedValue({ data: adminRole, error: null });
      mockSupabase.insert.mockResolvedValue({ error: null });

      // Act
      await createInitialMember(organizationId, userId);

      // Assert
      expect(mockSupabase.from).toHaveBeenCalledWith("roles");
      expect(mockSupabase.select).toHaveBeenCalledWith("id");
      expect(mockSupabase.eq).toHaveBeenCalledWith("name", "Admin");
      expect(mockSupabase.from).toHaveBeenCalledWith("members");
      expect(mockSupabase.insert).toHaveBeenCalledWith({
        organization_id: organizationId,
        profile_id: userId,
        role_id: adminRole.id,
        created_by: userId,
      });
    });

    it("should throw an error if the admin role is not found", async () => {
      // Arrange
      mockSupabase.single.mockResolvedValue({
        data: null,
        error: new Error("Role not found"),
      });

      // Act & Assert
      await expect(createInitialMember("org-123", "user-123")).rejects.toThrow(
        "Default 'Admin' role not found. Please seed the database."
      );
    });

    it("should throw an error if member insertion fails", async () => {
      // Arrange
      const adminRole = { id: "role-admin-123" };
      const errorMessage = "Insert failed";
      mockSupabase.single.mockResolvedValue({ data: adminRole, error: null });
      mockSupabase.insert.mockResolvedValue({ error: new Error(errorMessage) });

      // Act & Assert
      await expect(createInitialMember("org-123", "user-123")).rejects.toThrow(
        errorMessage
      );
    });
  });

  describe("isMemberOfAnyOrganization", () => {
    it("should return true if the user is a member of an organization", async () => {
      // Arrange
      mockSupabase.limit.mockResolvedValue({
        data: [{ id: "member-123" }],
        error: null,
      });

      // Act
      const result = await isMemberOfAnyOrganization("user-123");

      // Assert
      expect(result).toBe(true);
      expect(mockSupabase.from).toHaveBeenCalledWith("members");
      expect(mockSupabase.select).toHaveBeenCalledWith("id");
      expect(mockSupabase.eq).toHaveBeenCalledWith("profile_id", "user-123");
    });

    it("should return false if the user is not a member of any organization", async () => {
      // Arrange
      mockSupabase.limit.mockResolvedValue({ data: [], error: null });

      // Act
      const result = await isMemberOfAnyOrganization("user-123");

      // Assert
      expect(result).toBe(false);
    });

    it("should return false and log an error if the query fails", async () => {
      // Arrange
      const errorMessage = "Query failed";
      mockSupabase.limit.mockResolvedValue({
        data: null,
        error: new Error(errorMessage),
      });
      const consoleErrorSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      // Act
      const result = await isMemberOfAnyOrganization("user-123");

      // Assert
      expect(result).toBe(false);
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        "Error checking organization membership:",
        errorMessage
      );
      consoleErrorSpy.mockRestore();
    });
  });
});
