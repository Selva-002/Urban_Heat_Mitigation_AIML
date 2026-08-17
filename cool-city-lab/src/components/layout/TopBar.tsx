import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Bell, Menu, Moon, Presentation, RotateCcw, Search, Sun, FlaskConical, Cpu } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SidebarNav } from "./Sidebar";
import { LocationSelect } from "@/components/shared/LocationSelect";
import { useAppStore } from "@/store/useAppStore";
import { checkApiHealth } from "@/lib/api";
import { cn } from "@/lib/utils";

export function TopBar() {
  const reset = useAppStore((s) => s.resetDashboard);
  const research = useAppStore((s) => s.researchMode);
  const toggleResearch = useAppStore((s) => s.toggleResearch);
  const togglePresentation = useAppStore((s) => s.togglePresentation);
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    checkApiHealth().then((isOnline) => setBackendOnline(isOnline));
    const interval = setInterval(() => {
      checkApiHealth().then((isOnline) => setBackendOnline(isOnline));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="sticky top-0 z-[900] border-b border-border bg-background/85 backdrop-blur">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[18rem] border-none bg-transparent p-2">
              <SidebarNav onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight">URBANCOOLX</p>
            <p className="num hidden truncate text-[11px] text-muted-foreground sm:block">
              Chennai, Tamil Nadu · Landsat 8 ·{" "}
              {backendOnline ? (
                <span className="font-semibold text-forest inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-forest animate-pulse" />
                  ML Backend Connected
                </span>
              ) : (
                <span className="text-muted-foreground inline-flex items-center gap-1">
                  ● Engine Ready
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="hidden min-w-0 items-center gap-2 justify-self-center md:flex">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <LocationSelect className="w-56" />
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant={research ? "default" : "ghost"}
            size="sm"
            onClick={toggleResearch}
            aria-pressed={research}
            className="hidden sm:inline-flex"
          >
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            Research
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={togglePresentation}
            className="hidden sm:inline-flex"
          >
            <Presentation className="h-4 w-4" aria-hidden="true" />
            Present
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            onClick={() =>
              toast("3 heat alerts", {
                description: "T. Nagar, Velachery and OMR remain in the extreme risk band.",
              })
            }
          >
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggleTheme}>
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              reset();
              navigate({ to: "/" });
              toast.success("Dashboard reset", {
                description: "Location, layers, filters, sliders and modes restored to defaults.",
              });
            }}
          >
            <RotateCcw className={cn("h-4 w-4")} aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </Button>
        </div>
      </div>
    </header>
  );
}