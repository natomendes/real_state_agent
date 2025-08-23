import { ThemeToggle } from "./ThemeToggle";

export default function AuthHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 flex items-center justify-between p-4">
      <h1 className="text-2xl font-bold text-fg-default">Sales Assistant</h1>
      <ThemeToggle />
    </header>
  );
}
