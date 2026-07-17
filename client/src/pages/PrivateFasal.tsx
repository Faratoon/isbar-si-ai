import { Button } from "@/components/ui/button";
import { FASAL_META, FORM_URL, PRIVATE_FASALO } from "@/data/courses";
import { WeekIcon } from "@/components/WeekIcon";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Lock,
  Moon,
  Sparkles,
} from "lucide-react";

const COLOR_STYLES: Record<string, { icon: string; ring: string }> = {
  violet: {
    icon: "bg-violet-500/15 text-violet-400 border-violet-500/30",
    ring: "hover:border-violet-500/40",
  },
  emerald: {
    icon: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    ring: "hover:border-emerald-500/40",
  },
  sky: {
    icon: "bg-sky-500/15 text-sky-400 border-sky-500/30",
    ring: "hover:border-sky-500/40",
  },
};

export default function PrivateFasal() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 left-1/4 w-[500px] h-[300px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container relative py-12 md:py-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold mb-4">
            <Moon className="w-3.5 h-3.5" />
            FASAL GAAR AH — PRIVATE
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-3">
            {FASAL_META.title.split("(")[0]}
            <span className="gradient-text block md:inline"> (Private Classes)</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg mb-6">{FASAL_META.subtitle}</p>

          {/* Schedule summary — mobile friendly chips */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-border bg-card text-sm">
              <Calendar className="w-4 h-4 text-primary shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">Maalmaha</div>
                <b>{FASAL_META.days}</b>
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-border bg-card text-sm">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">Saacadaha</div>
                <b>{FASAL_META.hours}</b>
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-border bg-card text-sm">
              <Globe className="w-4 h-4 text-primary shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">Waqtiga</div>
                <b>Geeska Afrika (EAT)</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fasal cards */}
      <section className="container py-10 md:py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {PRIVATE_FASALO.map((fasal) => {
            const styles = COLOR_STYLES[fasal.color] ?? COLOR_STYLES.violet;
            return (
              <div
                key={fasal.id}
                className={`rounded-2xl border border-border bg-card p-6 flex flex-col transition-all duration-300 ${styles.ring}`}
              >
                <div className={`w-13 h-13 w-14 h-14 rounded-2xl border flex items-center justify-center mb-4 ${styles.icon}`}>
                  <WeekIcon name={fasal.icon} className="w-7 h-7" />
                </div>
                <h2 className="text-lg md:text-xl font-black mb-1">{fasal.name}</h2>
                <p className="text-xs text-muted-foreground font-semibold mb-3">{fasal.nameEn}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{fasal.summary}</p>

                {/* Topics */}
                <ul className="space-y-1.5 mb-5">
                  {fasal.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                      {topic}
                    </li>
                  ))}
                </ul>

                {/* Session times */}
                <div className="mt-auto space-y-2 mb-5">
                  {fasal.sessions.map((s) => (
                    <div
                      key={s.time}
                      className="flex items-center justify-between rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5"
                    >
                      <span className="text-xs font-bold text-primary">{s.label}</span>
                      <span className="text-sm font-black">{s.time}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground px-1">
                    <Calendar className="w-3 h-3" /> {fasal.days.join(" & ")} · {FASAL_META.timezone}
                  </div>
                </div>

                <Button asChild className="w-full gap-2 font-bold">
                  <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
                    <Lock className="w-4 h-4" /> Casharrada — Codso
                  </a>
                </Button>
              </div>
            );
          })}
        </div>

        {/* Weekly schedule table */}
        <div className="mt-12">
          <h2 className="text-xl md:text-2xl font-black mb-5 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Jadwalka Habeenkii (9PM – 1AM)
          </h2>
          <div className="rounded-2xl border border-border overflow-hidden overflow-x-auto">
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr className="bg-card border-b border-border text-left">
                  <th className="px-4 py-3 font-bold">Saacadda (EAT)</th>
                  <th className="px-4 py-3 font-bold">Fasalka</th>
                  <th className="px-4 py-3 font-bold">Jimce</th>
                  <th className="px-4 py-3 font-bold">Sabti</th>
                </tr>
              </thead>
              <tbody>
                {PRIVATE_FASALO.map((fasal) => (
                  <tr key={fasal.id} className="border-b border-border last:border-0 hover:bg-card/60 transition-colors">
                    <td className="px-4 py-3 font-bold text-primary whitespace-nowrap">
                      {fasal.sessions[0]?.time}
                    </td>
                    <td className="px-4 py-3 font-medium">{fasal.name}</td>
                    <td className="px-4 py-3 text-emerald-400 font-semibold">✓ Fasal</td>
                    <td className="px-4 py-3 text-emerald-400 font-semibold">✓ Fasal</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" /> Dhammaan waqtiyadu waa {FASAL_META.timezone}.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-2xl border border-primary/30 bg-primary/5 p-6 md:p-8 text-center">
          <Sparkles className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="text-xl md:text-2xl font-black mb-2">Ma rabtaa inaad ku biirto fasalka gaarka ah?</h3>
          <p className="text-muted-foreground max-w-xl mx-auto mb-5">
            Buuxi foomka — waxaan kula soo xiriiri doonaa jadwalka iyo links-ka casharrada.
          </p>
          <Button asChild size="lg" className="gap-2 font-bold">
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
              Buuxi Foomka <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
