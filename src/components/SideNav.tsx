"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems } from "./BottomNav";
import { Logo } from "./Logo";

export function SideNav() {
  const pathname = usePathname();

  return (
    <div className="hidden md:block fixed left-0 top-0 h-full w-64 border-r border-card bg-background/80 backdrop-blur-lg">
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-card">
          <Link href="/learn" className="flex items-center gap-2">
            <Logo className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold">Aviator Pro</span>
          </Link>
        </div>
        <nav className="flex-1 p-4">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 my-1 transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
