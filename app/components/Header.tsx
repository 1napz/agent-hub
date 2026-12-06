import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <User className="h-6 w-6" />
          <span className="text-xl font-bold">Agent Hub</span>
        </div>
        <nav className="flex gap-4">
          <Button variant="ghost">Agents</Button>
          <Button variant="ghost">Plugins</Button>
          <Button variant="ghost">Settings</Button>
        </nav>
      </div>
    </header>
  );
}
