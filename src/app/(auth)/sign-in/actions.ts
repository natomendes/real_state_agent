"use server";

import { z } from "zod";

import { signIn, signOut } from "@/lib/dal/auth";
import { SignInSchema } from "@/lib/schemas";

export async function signin(values: z.infer<typeof SignInSchema>) {
  return signIn(values);
}

export async function signout() {
  return signOut();
}
