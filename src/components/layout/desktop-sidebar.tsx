"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  Users,
  Bell,
  PlusSquare,
  Building2,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { AppLogo } from "./app-logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn, getInitials } from "@/lib/utils";
import type { UserRole } from "@/types/database";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

const doctorNav: NavItem[] = [
  { href: "/feed", label: "Feed", icon: Home },
  { href: "/profile", label: "My Profile", icon: User },
  { href: "/network", label: "Network", icon: Users },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/posts/new", label: "New Post", icon: PlusSquare },
];

const hospitalNav: NavItem[] = [
  { href: "/hospital/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/hospital/profile", label: "Hospital Profile", icon: Building2 },
  { href: "/hospital/associations", label: "Doctors", icon: Users },
  { href: "/hospital/notifications", label: "Notifications", icon: Bell },
];

interface DesktopSidebarProps {
  role: UserRole;
  displayName: string;
  avatarUrl?: string | null;
  onSignOut: () => void;
}

export function DesktopSidebar({ role, displayName, avatarUrl, onSignOut }: DesktopSidebarProps) {
  const pathname = usePathname();
  const navItems = role === "doctor" ? doctorNav : hospitalNav;

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen border-r border-border/50 bg-white fixed left-0 top-0 bottom-0 z-30">
      <div className="flex items-center h-16 px-6 border-b border-border/50">
        <AppLogo size="sm" />
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-brand-plum/10 text-brand-plum"
                      : "text-text-secondary hover:bg-background-secondary hover:text-text-primary"
                  )}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-border/50 p-4">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="h-9 w-9">
            {avatarUrl && <AvatarImage src={avatarUrl} alt={displayName} />}
            <AvatarFallback className="text-xs">{getInitials(displayName)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">{displayName}</p>
            <p className="text-xs text-text-secondary capitalize">{role.replace("_", " ")}</p>
          </div>
        </div>
        <button
          onClick={onSignOut}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-text-secondary hover:bg-background-secondary hover:text-error transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
