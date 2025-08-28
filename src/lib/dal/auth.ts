"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import {
  ForgotPasswordSchema,
  SignInSchema,
  SignUpSchema,
  UpdatePasswordSchema,
} from "@/lib/schemas";
import { createClient } from "@/utils/supabase/server";

export async function signIn(values: z.infer<typeof SignInSchema>) {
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

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function signUp(values: z.infer<typeof SignUpSchema>) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      data: {
        full_name: values.fullName,
      },
    },
  });

  if (error) {
    return {
      error: true,
      message: error.message,
    };
  }

  return {
    error: false,
    message: "Check your email to continue the sign-in process.",
  };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  return redirect("/sign-in");
}

export async function sendPasswordResetEmail(
  values: z.infer<typeof ForgotPasswordSchema>
) {
  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/update-password`,
  });

  if (error) {
    return {
      error: true,
      message: error.message,
    };
  }

  return {
    error: false,
    message: "Password reset link has been sent to your email.",
  };
}

export async function updateUserPassword(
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
