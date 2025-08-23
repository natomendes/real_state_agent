"use server";

import { z } from "zod";

import { updateUserPassword } from "@/lib/dal/auth";
import { UpdatePasswordSchema } from "@/lib/schemas";

export async function updatePassword(
  values: z.infer<typeof UpdatePasswordSchema>
) {
  return updateUserPassword(values);
}
