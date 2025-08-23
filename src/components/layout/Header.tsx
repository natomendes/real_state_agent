import { ThemeToggle } from "./ThemeToggle";
import { UserNav } from "./UserNav";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b border-stroke-subtle">
      <h1 className="text-2xl font-bold text-fg-default">Sales Assistant</h1>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <UserNav />
      </div>
    </header>
  );
}
