"use server";

import { SignInSchema } from "@/lib/schemas";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { z } from "zod";

export async function signin(values: z.infer<typeof SignInSchema>) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: values.email,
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

export async function signout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  return redirect("/sign-in");
}
