import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { formatRelativeTime } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Bell } from "lucide-react";

export const metadata: Metadata = { title: "Notifications" };

export default async function NotificationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: notifications } = await supabase
    .from("notifications")
    .select("*")
    .eq("recipient_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50);

  // Mark all as read
  await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("recipient_id", user.id)
    .eq("is_read", false);

  return (
    <div>
      <h1 className="text-xl font-bold text-text-primary mb-6">Notifications</h1>

      {(!notifications || notifications.length === 0) ? (
        <div className="text-center py-16">
          <Bell className="h-12 w-12 text-text-light mx-auto mb-3" />
          <p className="text-text-secondary">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <Card key={n.id} className={!n.is_read ? "border-brand-plum/20 bg-brand-plum/5" : ""}>
              <CardContent className="p-4">
                <p className="text-sm text-text-primary">{n.message}</p>
                <p className="text-xs text-text-light mt-1">{formatRelativeTime(n.created_at)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
