import Link from "next/link";
import { Newspaper } from "lucide-react";
import { auth } from "@/shared/auth";
import { ThemeToggle } from "@/features/theme-toggle/theme-toggle";
import { UserMenu } from "./user-menu";

export async function Header() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-bold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Newspaper className="h-4 w-4" />
          </span>
          EE News
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          {user ? (
            <UserMenu
              name={user.name}
              email={user.email}
              image={user.image}
            />
          ) : null}
        </div>
      </div>
    </header>
  );
}
