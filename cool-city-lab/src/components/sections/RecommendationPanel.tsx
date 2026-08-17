import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { recommendationsFor } from "@/data/mockRecommendations";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { useSelectedLocation } from "@/store/useAppStore";

export function RecommendationPanel() {
  const location = useSelectedLocation();
  const recs = recommendationsFor(location);

  return (
    <div className="space-y-4">
      {recs.map((rec, i) => (
        <motion.article
          key={rec.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="card-atlas p-6 transition-all duration-300 hover:shadow-md"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-border/70">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-primary" />
                <p className="num text-xs font-bold uppercase tracking-wider text-primary">
                  Trigger: {rec.trigger}
                </p>
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-foreground">{rec.headline}</h3>
            </div>
            <div className="shrink-0">
              <RiskBadge level={rec.severity} />
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Targeted Cooling Actions
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {rec.actions.map((a) => (
                <li
                  key={a.title}
                  className="group rounded-2xl border border-border/80 bg-muted/30 p-4 transition-all duration-200 hover:bg-muted/70 hover:border-primary/40 hover:shadow-sm"
                >
                  <p className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    <span>{a.title}</span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {a.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
  );
}