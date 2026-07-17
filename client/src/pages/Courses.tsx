import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CATALOG_META, COURSES, FORM_URL } from "@/data/courses";
import { WeekIcon } from "@/components/WeekIcon";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Lock,
  PlayCircle,
  Sparkles,
  Unlock,
  Users,
} from "lucide-react";

const COLOR_STYLES: Record<string, { chip: string; glow: string; icon: string }> = {
  red: {
    chip: "bg-red-500/15 text-red-300 border-red-500/30",
    glow: "from-red-500/20",
    icon: "bg-red-500/15 text-red-400 border-red-500/30",
  },
  sky: {
    chip: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    glow: "from-sky-500/20",
    icon: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  },
  emerald: {
    chip: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    glow: "from-emerald-500/20",
    icon: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  amber: {
    chip: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    glow: "from-amber-500/20",
    icon: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
};

export default function Courses() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 left-1/3 w-[500px] h-[300px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container relative py-12 md:py-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            KOORSOOYINKA — {CATALOG_META.language}
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-3">
            Koorsooyinka <span className="gradient-text">Isbar-Si AI</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg mb-6">
            {CATALOG_META.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-card text-sm">
              <BookOpen className="w-4 h-4 text-primary" />
              <b>{CATALOG_META.totalCourses}</b> Koorso
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-card text-sm">
              <PlayCircle className="w-4 h-4 text-primary" />
              <b>{CATALOG_META.totalLessons}+</b> Cashar
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-card text-sm">
              <Users className="w-4 h-4 text-primary" />
              Macallin: <b>{CATALOG_META.author}</b>
            </div>
          </div>
        </div>
      </section>

      {/* Course cards */}
      <section className="container py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {COURSES.map((course) => {
            const styles = COLOR_STYLES[course.color] ?? COLOR_STYLES.amber;
            return (
              <Link
                key={course.id}
                href={`/koorso/${course.slug}`}
                className="group relative rounded-2xl border border-border bg-card p-6 md:p-8 overflow-hidden transition-all duration-300 hover:border-primary/40 hover:-translate-y-1"
              >
                <div
                  className={`absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-bl ${styles.glow} to-transparent blur-2xl opacity-60 group-hover:opacity-100 transition-opacity`}
                />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${styles.icon}`}>
                      <WeekIcon name={course.icon} className="w-7 h-7" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-full border text-xs font-bold ${styles.chip}`}>
                        {course.badge}
                      </span>
                      {course.openAccess ? (
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-bold">
                          <Unlock className="w-3 h-3" /> Furan
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-secondary text-muted-foreground text-xs font-bold">
                          <Lock className="w-3 h-3" /> Diiwaangeli
                        </span>
                      )}
                    </div>
                  </div>
                  <h2 className="text-xl md:text-2xl font-black mb-2 group-hover:text-primary transition-colors">
                    {course.name}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-3">
                    {course.summary}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground font-semibold">
                      <span className="flex items-center gap-1">
                        <PlayCircle className="w-3.5 h-3.5" /> {course.duration}
                      </span>
                      <span>· {course.level}</span>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-bold text-primary">
                      Fur koorsada <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Form CTA */}
        <div className="mt-10 rounded-2xl border border-primary/30 bg-primary/5 p-6 md:p-8 text-center">
          <Sparkles className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="text-xl md:text-2xl font-black mb-2">
            Ma rabtaa gelitaanka casharrada oo dhan?
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto mb-5">
            Buuxi foomka diiwaangelinta — waxaad heli doontaa links-ka casharrada iyo wargelinta
            koorsooyinka cusub email ahaan.
          </p>
          <Button asChild size="lg" className="gap-2 font-bold">
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
              Isdiiwaangeli hadda <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
