import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronLeft, Flame, Sparkles } from "lucide-react";
import { navItems } from "./navItems";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const toggle = useAppStore((s) => s.toggleSidebar);
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "flex h-full flex-col rounded-3xl border border-border/80 bg-sidebar/95 p-3.5 shadow-[var(--shadow-atlas)] backdrop-blur-md transition-[width] duration-300",
        collapsed ? "w-[4.75rem]" : "w-[17rem]",
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-1.5 py-2">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
          <Flame className="h-5 w-5" aria-hidden="true" />
        </div>
        {!collapsed ? (
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-base font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
                URBANCOOLX
              </p>
            </div>
            <p className="truncate text-[11px] font-medium text-muted-foreground">
              AI Heat Intelligence
            </p>
          </div>
        ) : null}
      </div>

      {/* Navigation Links */}
      <ul className="mt-4 flex-1 space-y-1.5">
        {navItems.map((item) => {
          const active = pathname === item.to;
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={onNavigate}
                title={item.label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-primary/12 text-primary shadow-sm font-semibold dark:bg-primary/20"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                )}
              >
                {active && (
                  <span
                    className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary"
                    aria-hidden="true"
                  />
                )}
                <item.icon
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110",
                    active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                  )}
                  aria-hidden="true"
                />
                {!collapsed ? <span className="truncate">{item.label}</span> : null}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Bottom Status & Collapse */}
      <div className="space-y-2.5 border-t border-border/80 pt-3">
        {!collapsed ? (
          <div className="rounded-2xl border border-border/60 bg-muted/40 p-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Chennai Active
              </span>
              <span className="num text-[10px] text-muted-foreground">Landsat 8</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              224k satellite raster grid
            </p>
          </div>
        ) : null}
        <button
          type="button"
          onClick={toggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-border/80 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ChevronLeft
            className={cn("h-4 w-4 transition-transform duration-200", collapsed && "rotate-180")}
            aria-hidden="true"
          />
          {!collapsed ? <span>Collapse Menu</span> : null}
        </button>
      </div>
    </nav>
  );
}
