"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Users, Bell, PlusSquare, LayoutDashboard, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/database";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

const doctorNav: NavItem[] = [
  { href: "/feed", label: "Feed", icon: Home },
  { href: "/network", label: "Network", icon: Users },
  { href: "/posts/new", label: "Post", icon: PlusSquare },
  { href: "/notifications", label: "Alerts", icon: Bell },
  { href: "/profile", label: "Profile", icon: User },
];

const hospitalNav: NavItem[] = [
  { href: "/hospital/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/hospital/associations", label: "Doctors", icon: Users },
  { href: "/hospital/profile", label: "Profile", icon: Building2 },
  { href: "/hospital/notifications", label: "Alerts", icon: Bell },
];

interface MobileBottomNavProps {
  role: UserRole;
}

export function MobileBottomNav({ role }: MobileBottomNavProps) {
  const pathname = usePathname();
  const navItems = role === "doctor" ? doctorNav : hospitalNav;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-border/50 bg-white/90 backdrop-blur-md">
      <ul className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const isPost = item.href === "/posts/new";

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-colors",
                  isPost
                    ? "bg-brand-plum text-white px-4 py-2 rounded-xl"
                    : isActive
                    ? "text-brand-plum"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
