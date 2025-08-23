"use server";

import { z } from "zod";

import { signUp } from "@/lib/dal/auth";
import { SignUpSchema } from "@/lib/schemas";

export async function signup(values: z.infer<typeof SignUpSchema>) {
  return signUp(values);
}
