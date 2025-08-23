import { cn } from "@/lib/utils";

describe("cn", () => {
  it("should merge class names", () => {
    expect(cn("bg-red-500", "text-white")).toBe("bg-red-500 text-white");
  });

  it("should handle conditional class names", () => {
    expect(cn("bg-red-500", { "text-white": true })).toBe(
      "bg-red-500 text-white"
    );
    expect(cn("bg-red-500", { "text-white": false })).toBe("bg-red-500");
  });

  it("should merge conflicting class names correctly", () => {
    expect(cn("bg-red-500", "bg-blue-500")).toBe("bg-blue-500");
  });

  it("should handle various types of inputs", () => {
    expect(cn("bg-red-500", ["text-white", "p-4"], { "font-bold": true })).toBe(
      "bg-red-500 text-white p-4 font-bold"
    );
  });
});
