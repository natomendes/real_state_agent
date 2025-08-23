import { createClient } from "@/utils/supabase/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Mock '@supabase/ssr'
jest.mock("@supabase/ssr", () => ({
  createServerClient: jest.fn(),
}));

// Mock 'next/headers'
jest.mock("next/headers", () => ({
  cookies: jest.fn(),
}));

describe("Supabase Client (Server-side)", () => {
  beforeEach(() => {
    (createServerClient as jest.Mock).mockClear();
    (cookies as jest.Mock).mockClear();

    // Mock the return value of cookies()
    (cookies as jest.Mock).mockResolvedValue({
      getAll: jest.fn(),
      set: jest.fn(),
    });

    process.env.NEXT_PUBLIC_SUPABASE_URL = "test-server-url";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "test-server-key";
  });

  it("should create a Supabase server client with correct credentials and cookie handling", async () => {
    await createClient();

    expect(cookies).toHaveBeenCalledTimes(1);
    expect(createServerClient).toHaveBeenCalledTimes(1);

    expect(createServerClient).toHaveBeenCalledWith(
      "test-server-url",
      "test-server-key",
      expect.objectContaining({
        cookies: {
          getAll: expect.any(Function),
          setAll: expect.any(Function),
        },
      })
    );
  });
});
