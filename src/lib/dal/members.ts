import { createClient } from "@/utils/supabase/server";

// This constant would ideally come from a database query or a config file
const DEFAULT_ADMIN_ROLE_ID = "your-default-admin-role-id"; // TODO: Replace with actual role ID

export async function createInitialMember(
  organizationId: string,
  userId: string
) {
  const supabase = await createClient();

  const { error } = await supabase.from("members").insert({
    organization_id: organizationId,
    profile_id: userId,
    role_id: DEFAULT_ADMIN_ROLE_ID,
    created_by: userId,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function isMemberOfAnyOrganization(
  userId: string
): Promise<boolean> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("members")
    .select("id")
    .eq("profile_id", userId)
    .limit(1);

  if (error) {
    // It's generally better to log the error and not expose DB errors to the client
    console.error("Error checking organization membership:", error.message);
    // Depending on security policy, you might want to return true to fail-safe
    return false;
  }

  return data && data.length > 0;
}
