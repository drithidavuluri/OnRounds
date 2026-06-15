import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface AppLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AppLogo({ href = "/", size = "md", className }: AppLogoProps) {
  const sizes = {
    sm: { icon: "h-7 w-7 text-base", text: "text-base" },
    md: { icon: "h-9 w-9 text-lg", text: "text-xl" },
    lg: { icon: "h-11 w-11 text-xl", text: "text-2xl" },
  };

  const content = (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className={cn("flex items-center justify-center rounded-xl bg-brand-plum text-white font-bold", sizes[size].icon)}>
        OR
      </div>
      <span className={cn("font-bold text-brand-plum", sizes[size].text)}>{APP_NAME}</span>
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
