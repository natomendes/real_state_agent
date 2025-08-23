"use server";

import { UpdatePasswordSchema } from "@/lib/schemas";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { z } from "zod";

export async function updatePassword(
  values: z.infer<typeof UpdatePasswordSchema>
) {
  const supabase = await createClient();

  const { error } = await supabase.auth.updateUser({
    password: values.password,
  });

  if (error) {
    return {
      error: true,
      message: error.message,
    };
  }

  return redirect("/dashboard");
}
