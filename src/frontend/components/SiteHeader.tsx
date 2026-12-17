import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronDown, Facebook, Instagram, Linkedin, Menu, Search, Twitter, X } from "lucide-react";
import { WhatsAppIcon } from "@/frontend/components/WhatsAppIcon";
import { Button } from "@/frontend/components/ui/button";
import logo from "@/frontend/assets/logo.png";

const aboutLinks = [
  { to: "/about", label: "Our Story" },
  { to: "/about/team", label: "Our Team" },
  { to: "/about/mission-vision", label: "Mission & Vision" },
  { to: "/about/approach", label: "Our Approach" },
  { to: "/about/beneficiaries", label: "Our Beneficiaries" },
] as const;

const pressRoomLinks = [
  { to: "/press-room/news", label: "News Stories" },
  { to: "/press-room/publications", label: "Publications & Reports" },
  { to: "/press-room/jobs", label: "Jobs and Tenders" },
] as const;

const nav = [
  { to: "/testimonials", label: "TESTIMONIALS" },
  { to: "/contact", label: "UNM CLINIC" },
] as const;

const linkBase = "rounded-md px-2 py-2 text-xs text-primary-foreground transition-colors md:group-hover/bar:text-primary md:hover:text-accent! lg:px-3 lg:text-sm";
const linkActive = `${linkBase} underline decoration-accent decoration-2 underline-offset-8`;

const socialLinks = [
  { href: "https://www.facebook.com/uyisenganimanzi", label: "Facebook", Icon: Facebook },
  { href: "https://x.com/UyisenganImanzi", label: "X", Icon: Twitter },
  { href: "https://www.instagram.com/uyisenganimanzi_/", label: "Instagram", Icon: Instagram },
  { href: "https://www.linkedin.com/in/uyisenga-ni-imanzi-b8820a97/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://wa.me/250788729994", label: "WhatsApp", Icon: WhatsAppIcon },
] as const;

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clear = overlay && !scrolled;

  useEffect(() => {
    if (!overlay) return;
    const update = () => setScrolled(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overlay]);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [pressRoomOpen, setPressRoomOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [programs, setPrograms] = useState<{ id: number; title: string }[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    if (!searchOpen) {
      setSearchOpen(true);
      requestAnimationFrame(() => searchInput.current?.focus());
      return;
    }
    if (!q) { setSearchOpen(false); return; }
    setSearchOpen(false);
    setOpen(false);
    setQuery("");
    void navigate({ to: "/search", search: { q } });
  };

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/programs", { cache: "no-store", signal: controller.signal })
      .then((response) => response.ok ? response.json() : [])
      .then((data) => { if (Array.isArray(data)) setPrograms(data); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return (
    <>
    <div className={`relative z-40 hidden md:block ${overlay ? "bg-transparent" : "bg-brand-header"}`}>
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-end gap-2.5 px-4 sm:px-6">
        {socialLinks.map(({ href, label, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid size-9 place-items-center rounded-full bg-primary-foreground/20 text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary">
            <Icon className="size-4" />
          </a>
        ))}
        <form role="search" onSubmit={submitSearch} className="ml-3 flex h-12 items-stretch">
          {searchOpen && (
            <input
              ref={searchInput}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => { if (event.key === "Escape") setSearchOpen(false); }}
              placeholder="Search the website…"
              aria-label="Search the website"
              className="w-64 bg-card px-3 text-sm text-foreground outline-hidden placeholder:text-muted-foreground"
            />
          )}
          <button type="submit" aria-label="Search" className="grid w-14 place-items-center bg-header-action text-header-action-foreground transition hover:brightness-110">
            <Search className="size-5" strokeWidth={3} />
          </button>
        </form>
      </div>
    </div>
    <header data-clear={clear ? "true" : undefined} className={`group/bar sticky top-0 z-50 border-b border-primary-foreground/10 bg-gradient-to-r from-brand-header via-primary to-primary-glow shadow-[var(--shadow-header)] transition-colors md:hover:bg-card md:hover:bg-none ${clear ? "md:border-transparent md:bg-transparent md:bg-none md:shadow-none" : ""}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20">
        <Link to="/" aria-label="Uyisenga Ni Imanzi homepage" onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }} className="flex min-w-0 items-center gap-2 font-semibold tracking-tight text-primary-foreground sm:gap-3">
          <img src={logo} alt="Uyisenga Ni Imanzi logo" className="h-14 w-auto shrink-0 rounded-md bg-card p-1 sm:h-[60px]" />
        </Link>
        <nav aria-label="Main menu" className="site-menu hidden items-center gap-1 md:flex">
          <div className="group relative">
            <Link to="/about" className={`flex items-center gap-1 ${linkBase}`} activeProps={{ className: `flex items-center gap-1 ${linkActive}` }}>
              WHO WE ARE <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-56 translate-y-1 rounded-xl border border-border bg-popover p-1.5 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {aboutLinks.map((l) => (
                <Link key={l.to} to={l.to} className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="group relative">
            <Link to="/programs" className={`flex items-center gap-1 ${linkBase}`} activeProps={{ className: `flex items-center gap-1 ${linkActive}` }}>
              WHAT WE DO <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            <div id="desktop-programs-menu" className="invisible absolute left-0 top-full z-50 max-h-80 w-64 translate-y-1 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <Link to="/programs" onClick={() => setProgramsOpen(false)} className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary">All Programs</Link>
              {programs.map((program) => (
                <Link key={program.id} to="/programs/$id" params={{ id: String(program.id) }} onClick={() => setProgramsOpen(false)} className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary">{program.title}</Link>
              ))}
              <Link to="/programs/impact" onClick={() => setProgramsOpen(false)} className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary">Our Impact</Link>
            </div>
          </div>

          <div className="group relative">
            <Link to="/get-involved" className={`flex items-center gap-1 ${linkBase}`} activeProps={{ className: `flex items-center gap-1 ${linkActive}` }}>
              Press Room <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-56 translate-y-1 rounded-xl border border-border bg-popover p-1.5 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {pressRoomLinks.map((l) => (
                <Link key={l.to} to={l.to} className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/testimonials" className={linkBase} activeProps={{ className: linkActive }}>TESTIMONIALS</Link>
          <Link to="/contact" className={linkBase} activeProps={{ className: linkActive }}>UNM CLINIC</Link>

          <Button asChild size="sm" className="ml-2 h-10 rounded-none bg-header-action px-5 text-xs text-header-action-foreground shadow-md hover:bg-header-action/90 lg:text-sm">
            <Link to="/donate">Donate</Link>
          </Button>
        </nav>
        <button
          className="md:hidden rounded-md p-2 text-primary-foreground hover:bg-primary-foreground/10"
          onClick={() => setOpen((prev) => {
            if (prev) {
              setAboutOpen(false);
              setProgramsOpen(false);
              setPressRoomOpen(false);
            }
            return !prev;
          })}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-primary-foreground/10 bg-brand-header md:hidden">
          <nav aria-label="Main menu" className="site-menu mx-auto max-w-6xl p-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="space-y-2">
              <form role="search" onSubmit={(event) => { event.preventDefault(); const q = query.trim(); if (!q) return; setOpen(false); setQuery(""); void navigate({ to: "/search", search: { q } }); }} className="flex overflow-hidden rounded-xl bg-card">
                <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the website…" aria-label="Search the website" className="min-w-0 flex-1 bg-card px-3 py-3 text-sm text-foreground outline-hidden placeholder:text-muted-foreground" />
                <button type="submit" aria-label="Search" className="grid w-12 place-items-center bg-header-action text-header-action-foreground"><Search className="size-5" /></button>
              </form>
              <button
                type="button"
                onClick={() => setAboutOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-xl bg-primary-foreground/10 px-3 py-3 text-left text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/15"
              >
                <span>WHO WE ARE</span>
                <ChevronDown className={"h-4 w-4 transition-transform " + (aboutOpen ? "rotate-180" : "")} />
              </button>
              <div className={"overflow-hidden rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 transition-all " + (aboutOpen ? "max-h-96" : "max-h-0")}>
                <div className="space-y-1 overflow-y-auto px-2 py-2 text-sm text-primary-foreground" style={{ maxHeight: "20rem" }}>
                  {aboutLinks.map((l) => (
                    <Link key={l.to} to={l.to} onClick={() => { setOpen(false); setAboutOpen(false); }} className="block rounded-lg px-3 py-2 transition hover:bg-primary-foreground/10">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-[minmax(0,1fr)_auto] overflow-hidden rounded-xl bg-primary-foreground/10 text-sm font-semibold text-primary-foreground">
                <Link to="/programs" onClick={() => { setOpen(false); setProgramsOpen(false); }} className="px-3 py-3 transition hover:bg-primary-foreground/15">WHAT WE DO</Link>
                <button type="button" onClick={() => setProgramsOpen((value) => !value)} aria-expanded={programsOpen} aria-controls="mobile-programs-menu" aria-label="Show programs list" className="px-4 transition hover:bg-primary-foreground/15">
                  <ChevronDown className={`h-4 w-4 transition-transform ${programsOpen ? "rotate-180" : ""}`} />
                </button>
              </div>
              {programsOpen && (
                <div id="mobile-programs-menu" className="max-h-80 space-y-1 overflow-y-auto rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-2 text-sm text-primary-foreground">
                  <Link to="/programs" onClick={() => { setOpen(false); setProgramsOpen(false); }} className="block rounded-lg px-3 py-2 hover:bg-primary-foreground/10">All Programs</Link>
                  {programs.map((program) => (
                    <Link key={program.id} to="/programs/$id" params={{ id: String(program.id) }} onClick={() => { setOpen(false); setProgramsOpen(false); }} className="block rounded-lg px-3 py-2 hover:bg-primary-foreground/10">{program.title}</Link>
                  ))}
                  <Link to="/programs/impact" onClick={() => { setOpen(false); setProgramsOpen(false); }} className="block rounded-lg px-3 py-2 hover:bg-primary-foreground/10">Our Impact</Link>
                </div>
              )}

              {nav.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10">
                  {n.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => setPressRoomOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-xl bg-primary-foreground/10 px-3 py-3 text-left text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/15"
              >
                <span>Press Room</span>
                <ChevronDown className={"h-4 w-4 transition-transform " + (pressRoomOpen ? "rotate-180" : "")} />
              </button>
              <div className={"overflow-hidden rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 transition-all " + (pressRoomOpen ? "max-h-72" : "max-h-0")}>
                <div className="space-y-1 overflow-y-auto px-2 py-2 text-sm text-primary-foreground" style={{ maxHeight: "16rem" }}>
                  {pressRoomLinks.map((l) => (
                    <Link key={l.to} to={l.to} onClick={() => { setOpen(false); setPressRoomOpen(false); }} className="block rounded-lg px-3 py-2 transition hover:bg-primary-foreground/10">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Button asChild size="sm" className="w-full mt-2 bg-header-action text-header-action-foreground hover:bg-header-action/90">
                <Link to="/donate" onClick={() => setOpen(false)}>Donate</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
    </>
  );
}
