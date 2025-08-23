import { signout } from "@/app/(auth)/sign-in/actions";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b border-stroke-subtle">
      <h1 className="text-2xl font-bold text-fg-default">Sales Assistant</h1>
      <form action={signout}>
        <Button type="submit" variant="outline">
          Sign Out
        </Button>
      </form>
    </header>
  );
}
