import { middleware } from "@/middleware";
import { updateSession } from "@/utils/supabase/middleware";
import { NextRequest } from "next/server";

// Mock the updateSession utility
jest.mock("@/utils/supabase/middleware", () => ({
  updateSession: jest.fn(),
}));

describe("Main Middleware", () => {
  beforeEach(() => {
    (updateSession as jest.Mock).mockClear();
  });

  it("should call updateSession with the request object", async () => {
    // Create a mock NextRequest object. We cast an empty object to NextRequest
    // because we only need to verify that it's passed to updateSession.
    const request = {} as NextRequest;

    // Call the middleware
    await middleware(request);

    // Expect updateSession to have been called with the mock request
    expect(updateSession).toHaveBeenCalledWith(request);
    expect(updateSession).toHaveBeenCalledTimes(1);
  });
});
