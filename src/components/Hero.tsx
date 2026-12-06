import Image from "next/image";
import Link from "next/link";
import HeroDecor from "./HeroDecor";

type Arch = {
  src: string;
  alt: string;
  className: string;
  sizes: string;
  fetchPriority?: "high";
};

const arches: Arch[] = [
  {
    src: "/images/hero-table.jpg",
    alt: "Wedding reception table set with glassware and seasonal flowers",
    className: "hidden h-[46%] w-[11.5%] md:block",
    sizes: "(min-width: 768px) 12vw, 0vw",
  },
  {
    src: "/images/hero-rings.jpg",
    alt: "Two gold wedding bands resting on soft white fabric",
    className: "h-[72%] w-[30%] sm:h-[75%] sm:w-[21.5%]",
    sizes: "(min-width: 640px) 22vw, 30vw",
  },
  {
    src: "/images/hero-couple.jpg",
    alt: "Bride and groom sharing a kiss beneath a sheer veil",
    className: "h-full w-[36%] sm:w-[27%]",
    sizes: "(min-width: 640px) 28vw, 36vw",
    fetchPriority: "high",
  },
  {
    src: "/images/hero-cake.jpg",
    alt: "Bride and groom cutting a floral wedding cake",
    className: "h-[72%] w-[30%] sm:h-[75%] sm:w-[22%]",
    sizes: "(min-width: 640px) 22vw, 30vw",
  },
  {
    src: "/images/hero-hair.jpg",
    alt: "Bride with a braided floral updo, seen from behind",
    className: "hidden h-[46%] w-[12%] md:block",
    sizes: "(min-width: 768px) 12vw, 0vw",
  },
];

export default function Hero() {
  return (
    <section className="mx-auto bg-[#f2d9da] px-3 py-3 sm:px-6 sm:py-6 lg:px-9 lg:py-8 dark:bg-[#1a1114]">
      <div className="relative overflow-hidden rounded-sm bg-[#fffdfb] shadow-[0_24px_70px_-45px_rgba(107,45,60,0.45)] dark:bg-[#181113] dark:shadow-black/40">
        <HeroDecor />

        <div className="relative z-10 mx-auto max-w-3xl px-5 pt-12 text-center sm:px-8 sm:pt-16 lg:pt-20">
          <h1 className="font-serif text-[2.05rem] leading-[1.05] tracking-[-0.015em] text-ink sm:text-5xl md:text-6xl lg:text-[4.15rem]">
            We Bring Your Dream
            <br className="hidden sm:block" /> Wedding to Life
          </h1>

          <p className="mx-auto mt-5 max-w-[34rem] text-[0.95rem] leading-relaxed text-[#3d3835] sm:mt-6 sm:text-lg dark:text-[#cdbfba]">
            From planning to decoration and coordination –
            <br className="hidden sm:block" /> everything in one seamless
            service.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/services"
              className="inline-flex h-[54px] items-center justify-center border border-line-strong bg-transparent px-7 text-[0.95rem] font-medium text-ink transition-colors duration-300 hover:border-blush hover:bg-blush-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush dark:border-[#4a353b] dark:hover:bg-[#241a1d]"
            >
              Explore Our Services
            </Link>

            <Link
              href="/contact"
              className="inline-flex h-[54px] items-center justify-center bg-blush px-7 text-[0.95rem] font-medium text-on-blush transition-colors duration-300 hover:bg-blush-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush"
            >
              Book a Free Consultation
            </Link>
          </div>
        </div>

        {/* Arch gallery */}
        <div className="relative z-10 mt-10 flex h-[210px] w-full items-end justify-between gap-1.5 px-0 sm:mt-14 sm:h-[300px] sm:gap-2.5 md:h-[380px] lg:mt-16 lg:h-[460px] lg:gap-4 xl:h-[520px]">
          {arches.map((arch) => (
            <figure
              key={arch.src}
              className={`relative overflow-hidden rounded-t-full bg-muted ${arch.className}`}
            >
              <Image
                src={arch.src}
                alt={arch.alt}
                fill
                sizes={arch.sizes}
                loading="eager"
                fetchPriority={arch.fetchPriority}
                className="object-cover"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
