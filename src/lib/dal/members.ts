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
