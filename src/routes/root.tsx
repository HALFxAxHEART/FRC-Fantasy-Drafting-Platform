import {
  ClipboardListIcon,
  EyeIcon,
  HomeIcon,
  LogInIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  TrophyIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { NavLink, Outlet } from "react-router";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", to: "/", icon: HomeIcon, end: true },
  { label: "Drafts", to: "/drafts", icon: ClipboardListIcon },
  { label: "Teams", to: "/teams", icon: SearchIcon },
  { label: "Demo", to: "/demo", icon: EyeIcon },
  { label: "Login", to: "/login", icon: LogInIcon },
];

export function RootLayout() {
  const { setTheme } = useTheme();

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex min-h-16 w-full max-w-6xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <TrophyIcon className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">FRC Fantasy Drafting</p>
              <p className="text-xs text-muted-foreground">Michigan demo league</p>
            </div>
          </NavLink>

          <div className="flex items-center justify-between gap-2">
            <nav className="flex items-center gap-1 overflow-x-auto">
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  size="sm"
                  render={
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        cn(isActive && "bg-muted text-foreground")
                      }
                    />
                  }
                >
                  <item.icon data-icon="inline-start" />
                  {item.label}
                </Button>
              ))}
            </nav>

            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size="icon" />}>
                <SunIcon className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <MoonIcon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <Outlet />
      </main>

      <Separator />
      <Toaster />
    </div>
  );
}
