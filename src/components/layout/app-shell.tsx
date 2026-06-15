"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { DesktopSidebar } from "./desktop-sidebar";
import { MobileBottomNav } from "./mobile-bottom-nav";
import type { UserRole } from "@/types/database";
import { toast } from "sonner";

interface AppShellProps {
  role: UserRole;
  displayName: string;
  avatarUrl?: string | null;
  children: React.ReactNode;
}

export function AppShell({ role, displayName, avatarUrl, children }: AppShellProps) {
  const router = useRouter();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    toast.success("Signed out successfully");
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-background">
      <DesktopSidebar
        role={role}
        displayName={displayName}
        avatarUrl={avatarUrl}
        onSignOut={handleSignOut}
      />
      <main className="lg:pl-64 pb-16 lg:pb-0 min-h-screen">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
          {children}
        </div>
      </main>
      <MobileBottomNav role={role} />
    </div>
  );
}
