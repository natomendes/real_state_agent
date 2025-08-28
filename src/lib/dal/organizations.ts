import { createClient } from "@/utils/supabase/server";
import { z } from "zod";
import { CreateOrganizationSchema } from "../schemas";

export async function createOrganization(
  values: z.infer<typeof CreateOrganizationSchema>,
  userId: string
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("organizations")
    .insert({
      name: values.organizationName,
      created_by: userId,
    })
    .select("id")
    .single();

  if (error) {
    console.error(error);
    throw error;
  }

  return data;
}
