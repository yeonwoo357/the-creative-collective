import { useRouter } from "@tanstack/react-router";
import { ChevronLeft } from "@/components/PixelIcons";
import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";

export function BackButton({ className = "" }: { className?: string }) {
  const router = useRouter();
  const { t } = useI18n();
  return (
    <button
      aria-label={t("Back")}
      onClick={() => window.history.length > 1 ? router.history.back() : router.navigate({ to: "/" })}
      className={`icon-btn ${className}`}
    >
      <ChevronLeft className="size-[18px]" />
    </button>
  );
}

export function PageHeader({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <header className="flex items-center justify-between px-4 pb-2 pt-6">
      <h1 className="text-2xl font-semibold uppercase tracking-wide">{title}</h1>
      {right}
    </header>
  );
}
