"use server";

import { z } from "zod";

import { sendPasswordResetEmail } from "@/lib/dal/auth";
import { ForgotPasswordSchema } from "@/lib/schemas";

export async function sendResetPasswordEmail(
  values: z.infer<typeof ForgotPasswordSchema>
) {
  return sendPasswordResetEmail(values);
}
