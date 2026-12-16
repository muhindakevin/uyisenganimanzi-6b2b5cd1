import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Award, BookOpen, GraduationCap, HandHeart, HeartPulse, Home, Sprout, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { SiteLayout } from "@/frontend/components/SiteLayout";
import { groupImpactByProgram, normalizeImpactItems, type ImpactItem, type ImpactProgram } from "@/lib/impact";

export const Route = createFileRoute("/programs/impact")({
  head: () => ({
    meta: [
      { title: "Our Impact — Uyisenga Ni Imanzi (UNM)" },
      { name: "description", content: "The results of Uyisenga Ni Imanzi's work in numbers, program by program." },
      { property: "og:title", content: "Our Impact — Uyisenga Ni Imanzi" },
      { property: "og:description", content: "The results of our work in numbers, program by program." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OurImpact,
});

const ICONS: LucideIcon[] = [Users, HeartPulse, GraduationCap, HandHeart, Home, BookOpen, Sprout, TrendingUp, Award];

function OurImpact() {
  const [programs, setPrograms] = useState<ImpactProgram[]>([]);
  const [items, setItems] = useState<ImpactItem[]>([]);
  const [recognition, setRecognition] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/programs", { cache: "no-store" }).then((r) => r.json()),
      fetch("/api/content", { cache: "no-store" }).then((r) => r.json()),
    ])
      .then(([programRows, content]) => {
        if (Array.isArray(programRows)) setPrograms(programRows.map((p: any) => ({ id: Number(p.id), title: String(p.title ?? "") })));
        setItems(normalizeImpactItems(content?.impactItems));
        const rec = content?.about?.impactRecognition;
        setRecognition(Array.isArray(rec) ? rec.map((item: unknown) => String(item ?? "")).filter(Boolean) : []);
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const sections = groupImpactByProgram(programs, items);

  return (
    <SiteLayout>
      <section className="bg-linear-to-r from-brand-header via-primary to-primary-glow py-16 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="story-eyebrow text-primary-foreground! after:bg-primary-foreground! text-4xl! sm:text-5xl!">Our Impact</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-primary-foreground/90">The results of our work in numbers, program by program.</p>
        </div>
      </section>

      {sections.length > 1 ? (
        <nav aria-label="Impact by program" className="site-menu sticky top-16 z-30 bg-brand-header md:top-20">
          <div className="mx-auto flex max-w-6xl justify-start gap-2 overflow-x-auto px-4 sm:justify-center sm:px-6">
            {sections.map(({ program }) => (
              <a key={program.id} href={`#impact-program-${program.id}`} className="whitespace-nowrap px-4 py-4 text-sm text-primary-foreground transition-colors hover:text-impact-icon">{program.title}</a>
            ))}
          </div>
        </nav>
      ) : null}

      {loaded && sections.length === 0 ? (
        <p className="mx-auto max-w-6xl px-4 py-20 text-center text-muted-foreground sm:px-6">Impact numbers will appear here once the admin adds them.</p>
      ) : null}

      {sections.map(({ program, items: programItems }, sectionIndex) => {
        const dark = sectionIndex % 2 === 1;
        return (
          <section key={program.id} id={`impact-program-${program.id}`} aria-labelledby={`impact-heading-${program.id}`} className={`scroll-mt-32 py-16 sm:py-20 ${dark ? "bg-header-action" : "bg-background"}`}>
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 id={`impact-heading-${program.id}`} className={`program-heading ${dark ? "text-primary-foreground!" : ""}`}>{program.title}</h2>
              <ul className="mt-10 flex flex-wrap gap-5">
                {programItems.map((item, index) => {
                  const Icon = ICONS[index % ICONS.length] ?? Users;
                  return (
                    <li key={index} className={`min-w-0 grow basis-full p-6 text-primary-foreground sm:basis-[calc(50%_-_0.625rem)] lg:basis-[calc(33.333%_-_0.84rem)] ${dark ? "bg-primary-foreground/15" : "bg-header-action"}`}>
                      <div className="flex items-center gap-4">
                        <Icon aria-hidden="true" className="size-9 shrink-0 text-impact-icon" />
                        <p className="min-w-0 break-words text-2xl font-extrabold sm:text-3xl">{item.value}</p>
                      </div>
                      {item.description ? <p className="mt-4 text-base font-semibold leading-7">{item.description}</p> : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}

      {recognition.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
            <h2 className="text-xl font-semibold text-foreground">Recognition & memberships</h2>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {recognition.map((item, index) => <li key={index}>• {item}</li>)}
            </ul>
          </div>
        </section>
      ) : null}
    </SiteLayout>
  );
}
