"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

export const navItems = [{ href: "/learn", icon: BookOpen, label: "Aprenda" }];

export function BottomNav() {
  const pathname = usePathname();
  const { logout } = useAuth();

  const allNavItems = [
    ...navItems,
    { href: "#", icon: LogOut, label: "Sair", onClick: logout },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-card bg-background/80 backdrop-blur-lg md:hidden">
      <div className={cn("grid h-16", allNavItems.length > 2 ? `grid-cols-${allNavItems.length}` : "grid-cols-2")}>
        {allNavItems.map((item) => {
          if (item.onClick) {
            return (
              <button
                key={item.label}
                onClick={item.onClick}
                className="flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          }
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs transition-colors",
                pathname === item.href
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
