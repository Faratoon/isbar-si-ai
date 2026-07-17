import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { CATALOG_META, COURSES, FORM_URL } from "@/data/courses";
import { WeekIcon } from "@/components/WeekIcon";
import {
  ArrowRight,
  Bot,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MessageSquare,
  Moon,
  Sparkles,
  Zap,
} from "lucide-react";

const FEATURES = [
  {
    icon: MessageSquare,
    title: "AI Chat Kaaliye",
    desc: "La sheekayso kaaliyaha AI ee Af-Soomaaliga ku hadla — su'aal kasta oo ku saabsan AI, chatbots, iyo qorista weydii.",
    href: "/chat",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: GraduationCap,
    title: "4 Koorso oo AI ah",
    desc: "40 Cashar AI, AI Video Editing, Dropshipping & Zendrop AI, iyo Resources & Community — dhammaan Af-Soomaali.",
    href: "/koorso",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Moon,
    title: "Fasal Gaar ah",
    desc: "Maths, Programming, iyo Manhajka Canada — Jimce & Sabti, habeenkii 9PM–1AM (Waqtiga Geeska Afrika).",
    href: "/fasal",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
  },
  {
    icon: CalendarCheck,
    title: "Ballan Online ah",
    desc: "Qabso ballan online ah — dooro adeegga, maalinta iyo saacadda kuu habboon, kaddibna xaqiiji.",
    href: "/ballan",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
];

const STATS = [
  { value: "4", label: "Koorso" },
  { value: "68+", label: "Cashar" },
  { value: "3", label: "Fasal Gaar ah" },
  { value: "100%", label: "Af-Soomaali" },
];

const COURSE_COLORS: Record<string, string> = {
  red: "bg-red-500/10 text-red-400",
  sky: "bg-sky-500/10 text-sky-400",
  emerald: "bg-emerald-500/10 text-emerald-400",
  amber: "bg-amber-500/10 text-amber-400",
};

// Google icon
const GoogleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  const resources = COURSES.find((c) => c.slug === "resources-community");

  return (
    <div className="min-h-screen">
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-primary/15 blur-[120px]" />
          <div className="absolute top-40 -left-32 w-[400px] h-[400px] rounded-full bg-emerald-500/10 blur-[100px]" />
          <div className="absolute top-20 -right-32 w-[400px] h-[400px] rounded-full bg-sky-500/10 blur-[100px]" />
        </div>

        <div className="container relative py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            isbar-si.com — Barashada AI ee Af-Soomaaliga
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-6">
            Baro <span className="gradient-text">AI Chatbots</span>
            <br />
            iyo <span className="gradient-text">Automation</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10">
            {CATALOG_META.description}
          </p>

          {/* Big Google Login Button — always visible */}
          {!isAuthenticated ? (
            <div className="flex flex-col items-center gap-4 mb-2">
              <a
                href={getLoginUrl()}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-gray-800 font-black text-lg hover:bg-gray-50 active:scale-[0.97] transition-all duration-150 shadow-2xl ring-2 ring-white/40 hover:ring-white/70"
                style={{ minWidth: 280 }}
              >
                <GoogleIcon />
                <span>Soo gal Google-ka</span>
                <ArrowRight className="w-5 h-5 text-gray-500" />
              </a>
              <p className="text-sm text-muted-foreground">Bilaash — 1 daqiiqo ku diiwaangeli</p>
            </div>
          ) : (
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold text-base mb-2">
              <CheckCircle2 className="w-5 h-5" />
              Soo dhawoow, {user?.name?.split(' ')[0] || 'Arday'}!
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/koorso">
              <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 font-semibold text-base px-8 h-12">
                <GraduationCap className="w-5 h-5" />
                Fur Koorsooyinka
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button asChild size="lg" variant="outline" className="gap-2 font-semibold text-base px-8 h-12">
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
                <Sparkles className="w-5 h-5" />
                Isdiiwaangeli
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mt-16">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card/60 backdrop-blur p-4">
                <div className="text-3xl font-black gradient-text">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Features ===== */}
      <section className="container py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black mb-3">
            Maxaad ka heli doontaa <span className="gradient-text">Isbar-Si AI</span>?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hal meel oo dhammaystiran: koorsooyin AI ah, kaaliye AI ah, fasal gaar ah, iyo ballan online ah.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc, href, color, bg }) => (
            <Link key={title} href={href}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer">
                <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                <div className="flex items-center gap-1 text-sm text-primary font-medium mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Fur <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== Course preview ===== */}
      <section className="border-y border-border bg-card/30">
        <div className="container py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-2">
                <GraduationCap className="w-4 h-4" />
                KOORSOOYINKA
              </div>
              <h2 className="text-3xl md:text-4xl font-black">Koorsooyinka Isbar-Si AI</h2>
              <p className="text-muted-foreground mt-2">
                {CATALOG_META.totalCourses} koorso · {CATALOG_META.totalLessons}+ cashar · Macallin: {CATALOG_META.author}
              </p>
            </div>
            <Link href="/koorso">
              <Button variant="outline" className="gap-2">
                Dhammaan Koorsooyinka <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COURSES.map((course) => (
              <Link key={course.id} href={`/koorso/${course.slug}`}>
                <div className="group h-full rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-all duration-300 cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${COURSE_COLORS[course.color] ?? "bg-primary/10 text-primary"}`}>
                      <WeekIcon name={course.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-muted-foreground">{course.badge}</span>
                  </div>
                  <h3 className="font-bold text-sm leading-snug mb-1 group-hover:text-primary transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{course.duration} · {course.level}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Private Fasal + registration ===== */}
      <section className="container py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-2">
              <Moon className="w-4 h-4" />
              FASAL GAAR AH
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Fasal Gaar ah — <span className="gradient-text">Habeenkii</span>
            </h2>
            <p className="text-muted-foreground mb-6">
              3 fasalood oo gaar ah oo loogu talagalay ardayda: Maths, Programming, iyo Manhajka Canada.
              Jimce & Sabti, habeenkii 9PM ilaa 1AM (Waqtiga Geeska Afrika).
            </p>
            <div className="space-y-3 mb-7">
              {[
                { title: "Xisaabta (Maths)", time: "9:00 PM – 10:15 PM" },
                { title: "Programming", time: "10:30 PM – 11:45 PM" },
                { title: "Manhajka Canada", time: "12:00 AM – 1:00 AM" },
              ].map((f) => (
                <div key={f.title} className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
                  <span className="font-bold text-sm">{f.title}</span>
                  <span className="text-sm text-primary font-black">{f.time}</span>
                </div>
              ))}
            </div>
            <Link href="/fasal">
              <Button className="gap-2 font-semibold">
                <Moon className="w-4 h-4" /> Fur Fasalka Gaarka ah <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Right: registration card */}
          <div className="rounded-3xl border border-border bg-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-black">Sidee ku helaa casharrada?</h3>
            </div>
            <ul className="space-y-3">
              {[
                "Buuxi foomka diiwaangelinta (1 daqiiqo)",
                "Waxaad heli doontaa links-ka casharrada email ahaan",
                "Waxaad ku biiri doontaa email list-ka koorsooyinka cusub",
                "Wargelin toos ah marka cashar cusub la soo dhigo",
                "Gelitaan bulshada WhatsApp & Telegram",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="w-full mt-7 gap-2 font-semibold">
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
                <Zap className="w-4 h-4" /> Isdiiwaangeli Hadda — Bilaash
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== Resources & Community (real working links) ===== */}
      <section className="border-t border-border bg-card/30">
        <div className="container py-16 md:py-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black mb-2">
              Resources & <span className="gradient-text">Community</span>
            </h2>
            <p className="text-muted-foreground">
              Ku soo biir bulshada — WhatsApp, Telegram, YouTube, Facebook iyo Substack
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(resources?.lessons ?? []).map((link) => (
              <a
                key={link.title}
                href={link.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">Community</span>
                  <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h4 className="font-bold text-sm group-hover:text-primary transition-colors">{link.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{link.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="container py-16 md:py-24 text-center">
        <div className="relative rounded-3xl border border-primary/30 bg-gradient-to-b from-primary/10 to-transparent p-10 md:p-16 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-primary/15 blur-[100px]" />
          </div>
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              Diyaar ma u tahay inaad <span className="gradient-text">barato AI</span>?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Buuxi foomka diiwaangelinta maanta — waxaad heli doontaa links-ka casharrada iyo
              wargelinta koorsooyinka cusub.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {!isAuthenticated && (
                <a
                  href={getLoginUrl()}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-gray-800 font-black text-base hover:bg-gray-50 active:scale-[0.97] transition-all duration-150 shadow-2xl"
                >
                  <GoogleIcon />
                  Soo gal Google-ka
                  <ArrowRight className="w-4 h-4 text-gray-500" />
                </a>
              )}
              <Button asChild size="lg" className="gap-2 font-semibold px-8 h-12">
                <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
                  <Sparkles className="w-5 h-5" /> Isdiiwaangeli Hadda
                </a>
              </Button>
              <Link href="/ballan">
                <Button size="lg" variant="outline" className="gap-2 font-semibold px-8 h-12">
                  <CalendarCheck className="w-5 h-5" /> Qabso Ballan
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-border">
        <div className="container py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <span className="font-bold gradient-text">Isbar-Si AI</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <Link href="/koorso" className="hover:text-foreground transition-colors">Koorsooyinka</Link>
              <Link href="/fasal" className="hover:text-foreground transition-colors">Fasal Gaar</Link>
              <Link href="/ballan" className="hover:text-foreground transition-colors">Ballan</Link>
              <Link href="/chat" className="hover:text-foreground transition-colors">AI Chat</Link>
              <Link href="/kb" className="hover:text-foreground transition-colors">Knowledge Base</Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} isbar-si.com — Dhammaan xuquuqdu way xifdisan tahay
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
