import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SiteLayout } from "@/frontend/components/SiteLayout";
import { PartnersMarquee } from "@/frontend/components/PartnersMarquee";
import { Button } from "@/frontend/components/ui/button";
import { ProgramCard } from "@/frontend/components/ProgramCard";
import { TestimonialVideos } from "@/frontend/components/TestimonialVideos";
import { newsSlug } from "@/lib/news-links";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Uyisenga Ni Imanzi — Hope & Opportunity in Rwanda" },
      { name: "description", content: "UNM is a Rwandan NGO empowering young people and communities through psychosocial support, education, and economic opportunity." },
      { property: "og:title", content: "Uyisenga Ni Imanzi (UNM) — Empowering Rwandan Youth" },
      { property: "og:description", content: "Empowering Rwandan youth and communities through psychosocial care, learning, and livelihoods." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://test.uyisenganimanzi.org.rw/" },
    ],
    links: [
      { rel: "canonical", href: "https://test.uyisenganimanzi.org.rw/" },
    ],
  }),

  component: Index,
});

type Story = { id: number; title: string; summary: string; description: string | null; category: string; image?: string | null; link?: string | null; created_at?: string | null };

type HeroContent = {
  badge: string;
  title: string;
  description: string;
  ctaPrimaryLabel: string;
  ctaPrimaryLink: string;
  ctaSecondaryLabel: string;
  ctaSecondaryLink: string;
  slides: string[];
};

type Program = { id: number; title: string; description: string; image?: string | null };

const DEFAULT_HERO: HeroContent = {
  badge: "",
  title: "",
  description: "",
  ctaPrimaryLabel: "Donate",
  ctaPrimaryLink: "/donate",
  ctaSecondaryLabel: "Get Involved",
  ctaSecondaryLink: "/get-involved",
  slides: [],
};

function Index() {
  const [hero, setHero] = useState<HeroContent>(DEFAULT_HERO);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [stories, setStories] = useState<Story[]>([]);
  const [active, setActive] = useState(0);
  const [about, setAbout] = useState<{ storyTitle?: string; storyText?: string; storyImage?: string; storySecondaryImage?: string }>({});

  useEffect(() => {
    fetch("/api/content", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        const h = data?.hero as Partial<HeroContent> | undefined;
        if (h) {
          const slides = Array.isArray(h.slides) ? (h.slides.filter(Boolean) as string[]) : [];
          setHero({ ...DEFAULT_HERO, ...h, slides });
        }
        if (data?.about) setAbout(data.about);
      })
      .catch(() => {});
    fetch("/api/programs", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setPrograms(data.slice(0, 3));
      })
      .catch(() => {});
    fetch("/api/press-room?category=News&limit=5", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setStories(data as Story[]);
      })
      .catch(() => {});
  }, []);


  useEffect(() => {
    if (stories.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % stories.length), 6000);
    return () => clearInterval(id);
  }, [stories.length]);

  const secondaryAboutImage = about.storySecondaryImage || stories.find((story) => story.image && story.image !== about.storyImage)?.image || "";

  return (
    <SiteLayout overlayHeader={stories.length > 0}>
      <h1 className="sr-only">Uyisenga Ni Imanzi — Hope, Healing, and Opportunity in Rwanda</h1>

      {stories.length > 0 && (
        <section className="relative h-[calc(100vh-4rem)] min-h-[520px] w-full overflow-hidden bg-primary text-primary-foreground md:-mt-[calc(8rem+1px)] md:h-screen">
          {stories.map((s, i) => s.image ? (
            <img
              key={s.id}
              src={s.image}
              alt={i === active ? s.title : ""}
              aria-hidden={i !== active}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${i === active ? "opacity-100 animate-kenburns" : "opacity-0"}`}
            />
          ) : null)}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-hero-shade/80 via-hero-shade/45 to-hero-shade/10" />
          <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-48 bg-linear-to-b from-hero-shade/70 to-transparent md:block" />
          <div className="relative z-20 mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-16 md:px-20 sm:px-6">
            <Link to="/press-room/news/$id" params={{ id: newsSlug(stories[active]) }} className="block max-w-2xl border-l-4 border-accent pl-4 hover:underline">
              <span className="text-xs uppercase tracking-widest text-primary-foreground/70">Latest news</span>
              <h2 className="text-lg font-semibold sm:text-2xl">{stories[active]?.title}</h2>
            </Link>
          </div>
          {stories.length > 1 && (
            <>
              <Button type="button" variant="ghost" className="absolute left-2 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 rounded-full bg-primary/70 p-0 text-primary-foreground hover:bg-primary hover:text-primary-foreground md:flex" onClick={() => setActive((i) => (i - 1 + stories.length) % stories.length)} aria-label="Previous story"><ChevronLeft className="h-8 w-8" /></Button>
              <Button type="button" variant="ghost" className="absolute right-2 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 rounded-full bg-primary/70 p-0 text-primary-foreground hover:bg-primary hover:text-primary-foreground md:flex" onClick={() => setActive((i) => (i + 1) % stories.length)} aria-label="Next story"><ChevronRight className="h-8 w-8" /></Button>
              <div className="absolute inset-x-0 bottom-6 z-30 flex justify-center gap-2">
                {stories.map((_, i) => (
                  <Button variant="ghost" key={i} aria-label={`Go to story ${i + 1}`} onClick={() => setActive(i)} className={`h-2 min-w-0 rounded-full p-0 transition-all hover:bg-primary-foreground ${i === active ? "w-8 bg-primary-foreground" : "w-2 bg-primary-foreground/50"}`} />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {about.storyText ? (
        <section aria-label="Who we are" className="relative isolate overflow-hidden bg-background py-16 sm:py-24">
          <svg aria-hidden="true" viewBox="0 0 1000 650" className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full max-w-5xl text-primary/7" fill="currentColor">
            <path d="M170 25C460 90 760 340 900 600C650 530 330 295 170 25Z" />
            <path d="M60 210C350 205 660 360 900 600C540 620 215 450 60 210Z" />
            <path d="M80 430C405 390 720 480 900 600C575 720 255 645 80 430Z" />
            <path d="M890 50C1010 225 1020 425 970 570C850 425 850 210 890 50Z" />
          </svg>
          <div className={`mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:gap-20 ${about.storyImage ? "md:grid-cols-[0.9fr_1.1fr]" : ""}`}>
            {about.storyImage ? (
              <div className="relative mx-auto w-full max-w-[460px] pb-10 pl-10 sm:pb-12 sm:pl-12">
                <div className="relative aspect-square overflow-hidden rounded-full">
                  <img src={about.storyImage} alt={about.storyTitle || "Who we are"} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                {secondaryAboutImage ? (
                  <div className="absolute bottom-0 left-0 aspect-square w-[48%] overflow-hidden rounded-full border-[6px] border-background">
                    <img src={secondaryAboutImage} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                ) : null}
              </div>
            ) : null}
            <div className="min-w-0">
              <p className="story-eyebrow">Who We Are</p>
              <h2 className="mt-8 text-3xl font-extrabold uppercase leading-tight text-primary sm:text-4xl lg:text-5xl">{about.storyTitle}</h2>
              <p className="mt-6 line-clamp-6 text-base leading-7 text-foreground/90 sm:text-lg">{about.storyText}</p>
              <Button asChild size="lg" variant="outline" className="mt-8 rounded-none border-primary bg-transparent px-7 font-bold text-primary hover:bg-primary hover:text-primary-foreground"><Link to="/about">Read More</Link></Button>
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="program-heading">Our Programs</h2>

        {programs.length === 0 ? (
          <p className="mt-10 text-muted-foreground">Programs will appear here once the admin adds them.</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        )}
      </section>

      {stories.length > 0 && (
        <section className="bg-muted py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-wider text-primary">Latest news</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Stories from our communities</h2>
              </div>
              <Button asChild variant="outline"><Link to="/press-room/news">All news</Link></Button>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {stories.slice(0, 3).map((s) => (
                <Link key={s.id} to="/press-room/news/$id" params={{ id: newsSlug(s) }} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden bg-primary/10">
                    {s.image ? <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /> : null}
                  </div>
                  <div className="p-5">
                    {s.created_at ? <p className="text-xs text-muted-foreground">{new Date(s.created_at).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}</p> : null}
                    <h3 className="mt-2 text-lg font-semibold text-foreground group-hover:text-primary">{s.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{s.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <TestimonialVideos limit={3} />

      <PartnersMarquee />
    </SiteLayout>
  );
}
