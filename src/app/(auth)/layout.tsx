import AuthHeader from "@/components/layout/AuthHeader";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AuthHeader />
      <main className="flex min-h-screen flex-col items-center justify-center">
        {children}
      </main>
    </>
  );
}
