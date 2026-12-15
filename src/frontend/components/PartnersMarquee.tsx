import imbuto from "@/frontend/assets/partners/imbuto.jpg";
import wjr from "@/frontend/assets/partners/wjr.jpg";
import streetchild from "@/frontend/assets/partners/streetchild.png";
import ur from "@/frontend/assets/partners/ur.png";
import ucl from "@/frontend/assets/partners/ucl.jpg";
import lemonaid from "@/frontend/assets/partners/lemonaid.jpg";
import leeds from "@/frontend/assets/partners/leeds.jpg";
import irct from "@/frontend/assets/partners/irct.jpg";
import cafod from "@/frontend/assets/partners/cafod.jpg";
import who from "@/frontend/assets/partners/who.png";
import surf from "@/frontend/assets/partners/surf.jpg";
import unicef from "@/frontend/assets/partners/unicef.png";
import eu from "@/frontend/assets/partners/eu.jpg";

const partners = [
  { name: "Imbuto Foundation", src: imbuto },
  { name: "World Jewish Relief", src: wjr },
  { name: "Street Child", src: streetchild },
  { name: "University of Rwanda", src: ur },
  { name: "UCL", src: ucl },
  { name: "Lemonaid & ChariTea", src: lemonaid },
  { name: "University of Leeds", src: leeds },
  { name: "IRCT", src: irct },
  { name: "CAFOD", src: cafod },
  { name: "World Health Organization", src: who },
  { name: "SURF Survivors Fund", src: surf },
  { name: "UNICEF", src: unicef },
  { name: "European Union", src: eu },
];

export function PartnersMarquee() {
  return (
    <section aria-labelledby="partners-heading" className="bg-card py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="partners-heading" className="program-heading">
          Our Partners
        </h2>
        <ul className="mt-12 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:mt-16 sm:grid-cols-3 sm:gap-y-12 md:grid-cols-4 lg:grid-cols-7 lg:gap-x-8">
          {partners.map((p) => (
            <li
              key={p.name}
              className="flex h-28 min-w-0 items-center justify-center sm:h-32"
            >
              <img
                src={p.src}
                alt={p.name}
                loading="lazy"
                width={160}
                height={112}
                className="h-24 w-full max-w-40 object-contain sm:h-28"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
