import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin } from "lucide-react";
import { WhatsAppIcon } from "@/frontend/components/WhatsAppIcon";
import logo from "@/frontend/assets/logo.png";

const WHATSAPP_LINK = "https://wa.me/250788729994";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-brand-blue text-footer-foreground">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-8 lg:px-10 lg:pt-16">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[0.7fr_1.15fr_0.9fr_1.25fr] lg:gap-x-8">
        <div className="min-w-0">
          <Link to="/" aria-label="Uyisenga Ni Imanzi homepage" className="inline-block rounded-xl bg-footer-foreground p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-foreground">
            <img src={logo} alt="Uyisenga Ni Imanzi logo" width={251} height={163} loading="lazy" className="h-auto w-36" />
          </Link>
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-bold leading-tight">Social Media Channels</h2>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="https://www.facebook.com/uyisenganimanzi" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full bg-footer-foreground text-brand-blue transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-foreground"><Facebook className="size-5" /></a>
            <a href="https://www.instagram.com/uyisenganimanzi_/" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-footer-foreground text-brand-blue transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-foreground"><Instagram className="size-5" /></a>
            <a href="https://x.com/UyisenganImanzi" target="_blank" rel="noreferrer" aria-label="X" className="grid size-10 place-items-center rounded-full bg-footer-foreground text-brand-blue transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-foreground"><Twitter className="size-5" /></a>
            <a href="https://www.linkedin.com/in/uyisenga-ni-imanzi-b8820a97/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full bg-footer-foreground text-brand-blue transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-foreground"><Linkedin className="size-5" /></a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full bg-footer-foreground text-brand-blue transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-foreground"><WhatsAppIcon className="size-5" /></a>
          </div>
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-bold leading-tight">Useful Links</h2>
          <ul aria-label="Useful links" className="site-menu mt-6 space-y-3 text-xs text-footer-foreground/90 [&>li]:flex [&>li]:items-center [&>li]:gap-3 [&>li]:before:size-2.5 [&>li]:before:shrink-0 [&>li]:before:rounded-full [&>li]:before:border [&>li]:before:border-footer-foreground/80">
            <li><Link to="/about" className="hover:underline underline-offset-4">Who we are</Link></li>
            <li><Link to="/programs" className="hover:underline underline-offset-4">What we do</Link></li>
            <li><Link to="/get-involved" className="hover:underline underline-offset-4">Press Room</Link></li>
            <li><Link to="/testimonials" className="hover:underline underline-offset-4">Testimonials</Link></li>
            <li><Link to="/contact" className="hover:underline underline-offset-4">UNM Clinic</Link></li>
            <li><Link to="/donate" className="hover:underline underline-offset-4">Donate</Link></li>
            <li><Link to="/contact" className="hover:underline underline-offset-4">Contact</Link></li>
            <li><Link to="/admin" className="hover:underline underline-offset-4">Admin</Link></li>
          </ul>
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-bold leading-tight">Contact</h2>
          <ul className="mt-6 space-y-5 text-sm leading-relaxed text-footer-foreground/90">
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 size-5 shrink-0" /> <span>Kacyiru, KIGALI-RWANDA</span></li>
            <li className="flex items-start gap-3"><Phone className="mt-0.5 size-5 shrink-0" /> <a href="tel:+250788729994" className="hover:underline underline-offset-4">0788 729 994</a></li>
            <li className="flex items-start gap-3"><WhatsAppIcon className="mt-0.5 size-5 shrink-0" /> <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">WhatsApp: +250 788 729 994</a></li>
            <li className="flex items-start gap-3"><Mail className="mt-0.5 size-5 shrink-0" /> <a href="mailto:info@uyisenganimanzi.org.rw" className="min-w-0 break-words hover:underline underline-offset-4">info@uyisenganimanzi.org.rw</a></li>
          </ul>
        </div>
      </div>
        <div className="mt-12 border-t border-footer-foreground/40 pb-12 pt-7 text-center text-sm text-footer-foreground/90 sm:pb-2 lg:mt-14">
          Copyright © {new Date().getFullYear()} Uyisenga Ni Imanzi. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
