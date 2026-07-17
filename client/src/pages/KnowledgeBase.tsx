import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { KNOWLEDGE_BASE, type KBArticle } from "@/data/course";
import { WeekIcon } from "@/components/WeekIcon";
import { Streamdown } from "streamdown";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Search,
} from "lucide-react";

export default function KnowledgeBase() {
  const [query, setQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<KBArticle | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KNOWLEDGE_BASE;
    return KNOWLEDGE_BASE.map((cat) => ({
      ...cat,
      articles: cat.articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q)
      ),
    })).filter((cat) => cat.articles.length > 0);
  }, [query]);

  // ===== Article view =====
  if (activeArticle) {
    const category = KNOWLEDGE_BASE.find((c) => c.id === activeArticle.category);
    return (
      <div className="container py-10 max-w-3xl">
        <button
          onClick={() => setActiveArticle(null)}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Ku noqo Knowledge Base
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          {category?.title}
          <Link
            href="/koorso"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary text-muted-foreground hover:text-primary transition-colors"
          >
            <GraduationCap className="w-3 h-3" /> Koorsooyinka
          </Link>
        </div>
        <h1 className="text-3xl font-black mb-2">{activeArticle.title}</h1>
        <p className="text-muted-foreground mb-8">{activeArticle.description}</p>

        <div className="prose prose-sm dark:prose-invert max-w-none rounded-2xl border border-border bg-card p-6 md:p-8">
          <Streamdown>{activeArticle.content}</Streamdown>
        </div>

        <div className="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm">
            Ma rabtaa inaad sii barato? Fur <b>koorsooyinka</b> ama isdiiwaangeli.
          </p>
          <Link href="/koorso">
            <Button size="sm" className="gap-1.5 font-semibold">
              Fur Koorsooyinka <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // ===== Index view =====
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 left-1/3 w-[500px] h-[300px] rounded-full bg-sky-500/10 blur-[100px]" />
        </div>
        <div className="container relative py-12 md:py-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            KNOWLEDGE BASE
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-3">
            Maktabadda <span className="gradient-text">Aqoonta</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Maqaallo tixraac ah oo laga soo qaatay manhajka koorsada — mar kasta soo booqo si aad dib ugu eegto.
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Raadi maqaal... (tusaale: Python, API, Telegram)"
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-card text-sm focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        </div>
      </section>

      <section className="container py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
            Wax natiijo ah lama helin — isku day erey kale.
          </div>
        ) : (
          <div className="space-y-10">
            {filtered.map((cat) => (
              <div key={cat.id}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <WeekIcon name={cat.icon} className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black">{cat.title}</h2>
                    <p className="text-sm text-muted-foreground">{cat.description}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.articles.map((article) => (
                    <button
                      key={article.id}
                      onClick={() => {
                        setActiveArticle(article);
                        window.scrollTo({ top: 0 });
                      }}
                      className="group text-left rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <FileText className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        {article.weekRef && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                            T{article.weekRef}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{article.description}</p>
                      <div className="flex items-center gap-1 text-xs text-primary font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        Akhri <ArrowRight className="w-3 h-3" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
