import { createClient } from "@/utils/supabase/server";

export async function createInitialMember(
  organizationId: string,
  userId: string
) {
  const supabase = await createClient();

  // Fetch the ID of the 'Admin' role from the database.
  // This makes the function resilient to changes in the actual UUID.
  const { data: adminRole, error: roleError } = await supabase
    .from("roles")
    .select("id")
    .eq("name", "Admin")
    .single();

  if (roleError || !adminRole) {
    throw new Error(
      "Default 'Admin' role not found. Please seed the database."
    );
  }

  const { error } = await supabase.from("members").insert({
    organization_id: organizationId,
    profile_id: userId,
    role_id: adminRole.id,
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
