import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { COURSES, FORM_URL, lessonHref } from "@/data/courses";
import { WeekIcon } from "@/components/WeekIcon";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Info,
  Lock,
  PlayCircle,
  Unlock,
} from "lucide-react";

export default function CourseDetail() {
  const params = useParams<{ slug: string }>();
  const course = COURSES.find((c) => c.slug === params.slug);

  if (!course) {
    return (
      <div className="container py-24 text-center">
        <h1 className="text-2xl font-bold mb-4">Koorsadan lama helin</h1>
        <Link href="/koorso">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" /> Ku noqo Koorsooyinka
          </Button>
        </Link>
      </div>
    );
  }

  const prevCourse = COURSES.find((c) => c.id === course.id - 1);
  const nextCourse = COURSES.find((c) => c.id === course.id + 1);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 right-1/4 w-[400px] h-[260px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container relative py-10 md:py-14">
          <Link
            href="/koorso"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-5"
          >
            <ArrowLeft className="w-4 h-4" /> Dhammaan Koorsooyinka
          </Link>
          <div className="flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
              <WeekIcon name={course.icon} className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold">
                  {course.badge}
                </span>
                <span className="text-xs font-semibold text-muted-foreground">
                  {course.duration} · {course.level}
                </span>
                {course.openAccess ? (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-bold">
                    <Unlock className="w-3 h-3" /> Links Furan
                  </span>
                ) : (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-bold">
                    <Lock className="w-3 h-3" /> Diiwaangelin loo baahan yahay
                  </span>
                )}
              </div>
              <h1 className="text-2xl md:text-4xl font-black mb-2">{course.name}</h1>
              <p className="text-muted-foreground max-w-2xl">{course.summary}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10">
        {/* Access notice for locked courses */}
        {!course.openAccess && (
          <div className="mb-8 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3 flex-1">
              <Info className="w-5 h-5 text-amber-400 shrink-0" />
              <p className="text-sm text-muted-foreground">
                Si aad u hesho links-ka casharrada, <b className="text-foreground">buuxi foomka diiwaangelinta</b>.
                Marka aad buuxiso, links-ka koorsada ayaa laguu soo diri doonaa email ahaan.
              </p>
            </div>
            <Button asChild className="gap-2 font-bold shrink-0">
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
                Buuxi Foomka <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>
        )}

        {/* Lessons list */}
        <h2 className="text-xl md:text-2xl font-black mb-5 flex items-center gap-2">
          <PlayCircle className="w-5 h-5 text-primary" />
          {course.type === "links" ? "Xiriirrada" : "Casharrada"} ({course.totalLessons})
        </h2>
        <div className="grid gap-3">
          {course.lessons.map((lesson) => (
            <a
              key={lesson.number}
              href={lessonHref(course, lesson)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 md:p-5 hover:border-primary/40 hover:bg-primary/5 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-sm font-black text-primary shrink-0">
                {lesson.number}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold leading-snug group-hover:text-primary transition-colors truncate">
                  {lesson.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground line-clamp-1">
                  {lesson.description}
                </p>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-primary shrink-0">
                {course.openAccess ? (
                  <>
                    <span className="hidden sm:inline">Fur</span>
                    <ExternalLink className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span className="hidden sm:inline">Codso</span>
                    <Lock className="w-4 h-4" />
                  </>
                )}
              </span>
            </a>
          ))}
        </div>

        {/* Prev / Next */}
        <div className="mt-10 flex items-center justify-between gap-4">
          {prevCourse ? (
            <Link href={`/koorso/${prevCourse.slug}`}>
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">{prevCourse.name}</span>
                <span className="sm:hidden">Hore</span>
              </Button>
            </Link>
          ) : (
            <div />
          )}
          {nextCourse && (
            <Link href={`/koorso/${nextCourse.slug}`}>
              <Button variant="outline" className="gap-2">
                <span className="hidden sm:inline">{nextCourse.name}</span>
                <span className="sm:hidden">Xiga</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
