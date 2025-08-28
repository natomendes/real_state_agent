"use server";

import { createClient } from "@/utils/supabase/server";
import { v4 as uuidv4 } from "uuid";

export async function getApiToken() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("api_tokens")
    .select("token")
    .eq("user_id", user.id)
    .single();

  if (error) {
    // This will happen if the user doesn't have a token yet.
    return null;
  }

  return data.token;
}

export async function generateApiToken() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error: true,
      message: "User not found.",
      data: null,
    };
  }

  const newToken = uuidv4();

  const { data, error } = await supabase
    .from("api_tokens")
    .upsert(
      {
        user_id: user.id,
        token: newToken,
      },
      { onConflict: "user_id" }
    )
    .select("token")
    .single();

  if (error) {
    return {
      error: true,
      message: error.message,
      data: null,
    };
  }

  return {
    error: false,
    message: "New API token generated successfully.",
    data: data.token,
  };
}
