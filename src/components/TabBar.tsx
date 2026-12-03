import { Link, useRouterState } from "@tanstack/react-router";
import { Globe2, MessageCircle, Search, Ticket } from "@/components/PixelIcons";
import { useI18n, type MessageKey } from "@/lib/i18n";

const tabs: { to: "/" | "/search" | "/chat" | "/events"; label: MessageKey; Icon: typeof Globe2 }[] = [
  { to: "/", label: "Home", Icon: Globe2 },
  { to: "/search", label: "Discover", Icon: Search },
  { to: "/chat", label: "Chat", Icon: MessageCircle },
  { to: "/events", label: "Events", Icon: Ticket },
];

export const HIDE_TABS = ["/onboarding", "/intro", "/compose", "/chat/", "/competition"];

export function TabBar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { t } = useI18n();
  if (HIDE_TABS.some((p) => path.startsWith(p))) return null;
  return (
    <nav aria-label={t("Main")} className={`sticky bottom-0 z-30 px-3 pb-3 pt-2 ${path === "/" ? "night" : ""}`}>
      <div className="glass grid grid-cols-4 gap-1 rounded-full bg-black/55 p-1.5">
        {tabs.map(({ to, label, Icon }) => {
          const active = to === "/" ? path === "/" : path.startsWith(to);
          const translated = t(label);
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "page" : undefined}
              aria-label={translated}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full text-xs tracking-wide ${
                active
                  ? "bg-white/15 text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]"
                  : "text-white/65 hover:text-foreground"
              }`}
            >
              <Icon className="size-5" active={active} />
              {translated}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
