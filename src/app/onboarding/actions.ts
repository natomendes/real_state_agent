"use server";

import { createInitialMember } from "@/lib/dal/members";
import { createOrganization } from "@/lib/dal/organizations";
import { CreateOrganizationSchema } from "@/lib/schemas";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { z } from "zod";

export async function createOrganizationAction(
  values: z.infer<typeof CreateOrganizationSchema>
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  try {
    const organization = await createOrganization(values, user.id);
    await createInitialMember(organization.id, user.id);
  } catch (error) {
    console.log(error);
    return {
      error: true,
      message: (error as Error).message,
    };
  }

  return redirect("/dashboard");
}
