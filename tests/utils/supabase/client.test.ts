import { createClient } from "@/utils/supabase/client";
import { createBrowserClient } from "@supabase/ssr";

// Mock the createBrowserClient function from '@supabase/ssr'
jest.mock("@supabase/ssr", () => ({
  createBrowserClient: jest.fn(),
}));

describe("Supabase Client (Client-side)", () => {
  beforeEach(() => {
    // Clear all instances and calls to constructor and all methods:
    (createBrowserClient as jest.Mock).mockClear();
    // Set mock environment variables
    process.env.NEXT_PUBLIC_SUPABASE_URL = "test-url";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-key";
  });

  it("should create a Supabase browser client with correct credentials", () => {
    createClient();
    expect(createBrowserClient).toHaveBeenCalledWith("test-url", "test-key");
  });

  it("should be called once", () => {
    createClient();
    expect(createBrowserClient).toHaveBeenCalledTimes(1);
  });
});
