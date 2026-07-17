import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { FORM_URL } from "@/data/courses";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Info,
  MessageSquare,
} from "lucide-react";

/** Booking service options */
const SERVICES = [
  { id: "koorso", label: "Koorsada AI (Group)", desc: "Su'aalo ku saabsan koorsooyinka AI" },
  { id: "fasal-gaar", label: "Fasal Gaar ah (Private)", desc: "Maths, Programming, Manhajka Canada" },
  { id: "la-talin", label: "La-talin AI/Chatbot", desc: "Talo ku saabsan mashruucaaga AI ama chatbot" },
  { id: "kale", label: "Wax kale", desc: "Ballan kale oo gaar ah" },
];

/** Available day options (next 14 days, skipping nothing — user picks) */
function nextDays(count: number): { iso: string; label: string }[] {
  const days: { iso: string; label: string }[] = [];
  const names = ["Axad", "Isniin", "Talaado", "Arbaco", "Khamiis", "Jimce", "Sabti"];
  const months = ["Jan", "Feb", "Mar", "Abr", "May", "Jun", "Lul", "Ogo", "Seb", "Okt", "Nof", "Dis"];
  const d = new Date();
  for (let i = 1; i <= count; i++) {
    const day = new Date(d);
    day.setDate(d.getDate() + i);
    days.push({
      iso: day.toISOString().slice(0, 10),
      label: `${names[day.getDay()]} ${day.getDate()} ${months[day.getMonth()]}`,
    });
  }
  return days;
}

const TIME_SLOTS = [
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
  "10:30 PM",
  "11:00 PM",
  "11:30 PM",
  "12:00 AM",
  "12:30 AM",
];

export default function Booking() {
  const [service, setService] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const days = useMemo(() => nextDays(14), []);

  const ready = service && day && time;
  const selectedService = SERVICES.find((s) => s.id === service);
  const selectedDay = days.find((d) => d.iso === day);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 right-1/3 w-[450px] h-[280px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container relative py-12 md:py-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold mb-4">
            <CalendarCheck className="w-3.5 h-3.5" />
            BALLAN — BOOKING
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-3">
            Qabso <span className="gradient-text">Ballan Online ah</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Dooro adeegga, maalinta iyo saacadda kuu habboon — kaddibna buuxi foomka si aan kuula
            soo xiriirno oo aan kuu xaqiijinno ballanta.
          </p>
        </div>
      </section>

      <section className="container py-10 md:py-12 max-w-4xl">
        {/* Step 1: Service */}
        <div className="mb-8">
          <h2 className="text-lg md:text-xl font-black mb-4 flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-primary/15 text-primary text-sm font-black flex items-center justify-center">1</span>
            Dooro Adeegga
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                onClick={() => setService(s.id)}
                className={`text-left rounded-xl border p-4 transition-all ${
                  service === s.id
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">{s.label}</span>
                  {service === s.id && <CheckCircle2 className="w-4 h-4 text-primary" />}
                </div>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Day */}
        <div className="mb-8">
          <h2 className="text-lg md:text-xl font-black mb-4 flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-primary/15 text-primary text-sm font-black flex items-center justify-center">2</span>
            Dooro Maalinta
          </h2>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
            {days.map((d) => (
              <button
                key={d.iso}
                onClick={() => setDay(d.iso)}
                className={`shrink-0 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                  day === d.iso
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <CalendarDays className="w-4 h-4 mx-auto mb-1" />
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Time */}
        <div className="mb-8">
          <h2 className="text-lg md:text-xl font-black mb-4 flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-primary/15 text-primary text-sm font-black flex items-center justify-center">3</span>
            Dooro Saacadda <span className="text-xs font-semibold text-muted-foreground">(Waqtiga Geeska Afrika)</span>
          </h2>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {TIME_SLOTS.map((t) => (
              <button
                key={t}
                onClick={() => setTime(t)}
                className={`rounded-xl border px-2 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                  time === t
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Summary + confirm */}
        <div
          className={`rounded-2xl border p-6 transition-all ${
            ready ? "border-primary/40 bg-primary/5" : "border-border bg-card"
          }`}
        >
          <h3 className="font-black mb-4 flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-primary" /> Xaqiijinta Ballanta
          </h3>
          {ready ? (
            <>
              <div className="grid sm:grid-cols-3 gap-3 mb-5 text-sm">
                <div className="flex items-center gap-2 rounded-xl bg-secondary px-3.5 py-2.5">
                  <MessageSquare className="w-4 h-4 text-primary shrink-0" />
                  <b className="truncate">{selectedService?.label}</b>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-secondary px-3.5 py-2.5">
                  <CalendarDays className="w-4 h-4 text-primary shrink-0" />
                  <b>{selectedDay?.label}</b>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-secondary px-3.5 py-2.5">
                  <Clock className="w-4 h-4 text-primary shrink-0" />
                  <b>{time} <span className="text-xs text-muted-foreground">EAT</span></b>
                </div>
              </div>
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 mb-5 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Marka aad gujiso "Xaqiiji Ballanta", foomka ayaa furmaya. Fadlan ku qor
                  faahfaahinta ballantaada: <b className="text-foreground">{selectedService?.label} — {selectedDay?.label} — {time} (EAT)</b>,
                  si aan kuula soo xiriirno.
                </p>
              </div>
              <Button asChild size="lg" className="w-full sm:w-auto gap-2 font-bold">
                <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
                  Xaqiiji Ballanta <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Fadlan dooro adeegga, maalinta iyo saacadda si aad u xaqiijiso ballanta.
            </p>
          )}
        </div>

        {/* Direct form link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-3">
            Ma doorbidaysaa inaad si toos ah u buuxiso foomka?
          </p>
          <Button asChild variant="outline" className="gap-2">
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
              Fur Foomka <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
          <p className="text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1.5">
            <Globe className="w-3.5 h-3.5" /> Dhammaan waqtiyadu waa Waqtiga Geeska Afrika (EAT, UTC+3).
          </p>
        </div>
      </section>
    </div>
  );
}
