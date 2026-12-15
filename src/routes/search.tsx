import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { SiteLayout } from "@/frontend/components/SiteLayout";
import { newsSlug } from "@/lib/news-links";
import { matchesQuery } from "@/lib/search";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.trim() ? { q: q.trim() } : {};
  },
  head: () => ({
    meta: [
      { title: "Search — Uyisenga Ni Imanzi" },
      { name: "description", content: "Search news stories, publications, jobs and programs from Uyisenga Ni Imanzi." },
      { property: "og:title", content: "Search — Uyisenga Ni Imanzi" },
      { property: "og:description", content: "Search news stories, publications, jobs and programs from Uyisenga Ni Imanzi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SearchPage,
});

type Press = { id: number; title: string; summary?: string | null; description?: string | null; category: string };
type Program = { id: number; title: string; description?: string | null; long_description?: string | null };
type SubProgram = Program & { program_id: number };
type Data = { press: Press[]; programs: Program[]; subs: SubProgram[] };

const list = <T,>(url: string): Promise<T[]> =>
  fetch(url, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : []))
    .then((d) => (Array.isArray(d) ? (d as T[]) : []))
    .catch(() => []);

const cardClass = "block rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary";

function SearchPage() {
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(q);
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => setText(q), [q]);
  useEffect(() => {
    let live = true;
    Promise.all([list<Press>("/api/press-room"), list<Program>("/api/programs"), list<SubProgram>("/api/sub-programs")])
      .then(([press, programs, subs]) => { if (live) setData({ press, programs, subs }); });
    return () => { live = false; };
  }, []);

  const results = useMemo(() => {
    if (!data || !q) return null;
    return {
      press: data.press.filter((i) => matchesQuery(q, i.title, i.summary, i.description, i.category)),
      programs: data.programs.filter((i) => matchesQuery(q, i.title, i.description, i.long_description)),
      subs: data.subs.filter((i) => matchesQuery(q, i.title, i.description, i.long_description)),
    };
  }, [data, q]);
  const total = results ? results.press.length + results.programs.length + results.subs.length : 0;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = text.trim();
    void navigate({ to: ".", search: value ? { q: value } : {} });
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h1 className="site-menu text-3xl font-bold text-primary">Search</h1>
        <form role="search" onSubmit={submit} className="mt-6 flex overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
          <input type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder="Type what you are looking for…" aria-label="Search words" className="min-w-0 flex-1 bg-card px-4 py-3 text-foreground outline-hidden placeholder:text-muted-foreground" />
          <button type="submit" aria-label="Search" className="grid w-14 place-items-center bg-accent text-accent-foreground transition hover:brightness-110"><Search className="size-5" /></button>
        </form>

        {!q ? (
          <p className="mt-8 text-muted-foreground">Type a word above to search news, publications, jobs and programs.</p>
        ) : !results ? (
          <p className="mt-8 text-muted-foreground">Searching…</p>
        ) : (
          <>
            <p className="mt-8 text-sm text-muted-foreground" role="status">{total === 0 ? `No results found for “${q}”.` : `${total} result${total === 1 ? "" : "s"} for “${q}”`}</p>
            <ul className="mt-6 space-y-4">
              {results.programs.map((item) => (
                <li key={`p${item.id}`}>
                  <Link to="/programs/$id" params={{ id: String(item.id) }} className={cardClass}>
                    <span className="text-xs font-semibold uppercase text-accent">Program</span>
                    <h2 className="mt-1 text-lg font-semibold text-foreground">{item.title}</h2>
                    {item.description ? <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.description}</p> : null}
                  </Link>
                </li>
              ))}
              {results.subs.map((item) => (
                <li key={`s${item.id}`}>
                  <Link to="/programs/$id/sub/$subId" params={{ id: String(item.program_id), subId: String(item.id) }} className={cardClass}>
                    <span className="text-xs font-semibold uppercase text-accent">Project</span>
                    <h2 className="mt-1 text-lg font-semibold text-foreground">{item.title}</h2>
                    {item.description ? <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.description}</p> : null}
                  </Link>
                </li>
              ))}
              {results.press.map((item) => {
                const body = (
                  <>
                    <span className="text-xs font-semibold uppercase text-accent">{item.category}</span>
                    <h2 className="mt-1 text-lg font-semibold text-foreground">{item.title}</h2>
                    {item.summary ? <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.summary}</p> : null}
                  </>
                );
                return (
                  <li key={`n${item.id}`}>
                    {item.category === "News" ? (
                      <Link to="/press-room/news/$id" params={{ id: newsSlug(item) }} className={cardClass}>{body}</Link>
                    ) : item.category === "Jobs" ? (
                      <Link to="/press-room/jobs" className={cardClass}>{body}</Link>
                    ) : (
                      <Link to="/press-room/publications" className={cardClass}>{body}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>
    </SiteLayout>
  );
}
