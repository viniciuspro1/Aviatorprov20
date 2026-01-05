"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Download, FileText, UserCog } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Principal" },
  { href: "/learn", icon: BookOpen, label: "Aprenda" },
  { href: "/download", icon: Download, label: "Baixar App" },
  { href: "/pdf", icon: FileText, label: "PDF" },
];

const adminItem = { href: "/admin", icon: UserCog, label: "Admin" };

export function BottomNav() {
  const pathname = usePathname();
  const { isAdmin } = useAuth();
  
  const allNavItems = isAdmin ? [...navItems, adminItem] : navItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-card bg-background/80 backdrop-blur-lg md:hidden">
      <div className="grid h-16 grid-cols-4">
        {navItems.map((item) => (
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
        ))}
        {isAdmin && (
           <Link
             key={adminItem.href}
             href={adminItem.href}
             className={cn(
               "flex flex-col items-center justify-center gap-1 text-xs transition-colors md:hidden",
               pathname === adminItem.href
                 ? "text-primary"
                 : "text-muted-foreground hover:text-foreground"
             )}
           >
             <adminItem.icon className="h-5 w-5" />
             <span>{adminItem.label}</span>
           </Link>
        )}
      </div>
    </nav>
  );
}
