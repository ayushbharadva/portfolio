import { profile } from "@/data/content";

export function Copyright({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-muted ${className}`}>
      © {new Date().getFullYear()} {profile.name}
    </p>
  );
}
