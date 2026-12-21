import { useEffect, useState } from "react";

export type BannerPage = "about" | "programs" | "testimonials" | "clinic";

export function PageBanner({ page, title }: { page: BannerPage; title: string }) {
  const [image, setImage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/content", { cache: "no-store", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((content) => {
        const value = content?.pageBanners?.[page];
        if (typeof value === "string") setImage(value);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [page]);

  return (
    <section data-page-banner={page} className="relative h-72 w-full overflow-hidden bg-linear-to-r from-brand-header via-primary to-primary-glow text-primary-foreground sm:h-96 md:-mt-[calc(8rem+1px)] md:h-[75vh] md:min-h-[520px]">
      {image ? <img src={image} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" /> : null}
      {image ? <div className="pointer-events-none absolute inset-0 bg-hero-shade/45" /> : null}
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-48 bg-linear-to-b from-hero-shade/70 to-transparent md:block" />
      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-10 sm:px-6 md:pb-20">
        <h1 className="relative w-fit pb-3 text-3xl font-extrabold text-primary-foreground sm:text-5xl">
          {title}
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-28 -rotate-6 bg-primary-glow" />
        </h1>
      </div>
    </section>
  );
}
