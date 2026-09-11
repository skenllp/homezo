import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import roomWeek from "@/assets/room-week.jpg";
import philosophyImg from "@/assets/philosophy.jpg";
import complete1 from "@/assets/complete-1.jpg";
import complete2 from "@/assets/complete-2.jpg";
import showroomImg from "@/assets/showroom.jpg";
import spaceAppliances from "@/assets/space-appliances.jpg";
import gal1 from "@/assets/gal-1.jpg";
import gal2 from "@/assets/gal-2.jpg";
import gal3 from "@/assets/gal-3.jpg";
import gal4 from "@/assets/gal-4.jpg";
import gal5 from "@/assets/gal-5.jpg";
import gal6 from "@/assets/gal-6.jpg";
import { Reveal } from "@/components/homezo/reveal";
import { CarouselButton } from "@/components/homezo/sections-top";
import {
  applianceLead,
  applianceSupport,
  customerStorySlots,
  formatPrice,
  philosophyPillars,
  PLACEHOLDER_NOTE,
  roomHotspots,
} from "@/lib/homezo-data";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

/* ---------------- 06 · ROOM OF THE WEEK ---------------- */

export function RoomOfTheWeek() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState(0);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      frame = window.requestAnimationFrame(() => {
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        setOffset((Math.min(Math.max(progress, 0), 1) - 0.5) * 48);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="relative min-h-[88svh] overflow-hidden bg-graphite-deep">
      <img
        src={roomWeek}
        alt="A modern living room styled with a modular sofa and walnut coffee table"
        loading="lazy"
        width={1920}
        height={1080}
        style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.08)` }}
        className="absolute inset-0 size-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-graphite-deep/55" />
      <div className="absolute inset-0 bg-linear-to-r from-graphite-deep/90 via-graphite-deep/35 to-transparent" />

      {roomHotspots.map((hotspot) => (
        <div
          key={hotspot.id}
          className="absolute hidden md:block"
          style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
        >
          <button
            type="button"
            aria-label={hotspot.label}
            onMouseEnter={() => setActive(hotspot.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(hotspot.id)}
            onBlur={() => setActive(null)}
            className="grid size-8 place-items-center rounded-full border border-ivory/60 bg-graphite-deep/40 text-ivory backdrop-blur-sm transition-colors hover:border-walnut hover:text-walnut"
          >
            <Plus className="size-3.5" strokeWidth={1.5} />
          </button>
          <span
            className={cn(
              "pointer-events-none absolute top-1/2 left-11 -translate-y-1/2 border border-ivory/20 bg-graphite-deep/85 px-3 py-1.5 text-[10px] tracking-[0.18em] whitespace-nowrap text-ivory uppercase backdrop-blur-sm transition-opacity duration-300",
              active === hotspot.id ? "opacity-100" : "opacity-0",
            )}
          >
            {hotspot.label}
          </span>
        </div>
      ))}

      <div className="relative mx-auto flex min-h-[88svh] max-w-[1400px] items-end px-5 py-20 md:px-10 md:py-28">
        <Reveal className="max-w-lg">
          <p className="eyebrow eyebrow-light">Room of the week</p>
          <h2 className="display mt-7 text-4xl text-ivory md:text-6xl">
            The modern
            <br />
            living room.
          </h2>
          <p className="mt-7 max-w-sm text-[15px] leading-relaxed text-ivory/70">
            Warm textures, clean lines and a low centre of gravity — a room built around the sofa,
            the light and the way an evening actually unfolds.
          </p>
          <a
            href="#best-sellers"
            className="group mt-9 inline-flex items-center gap-3 bg-walnut px-7 py-4 text-[12px] font-bold tracking-[0.18em] text-graphite-deep uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-walnut-light"
          >
            Shop the room
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 07 · HOME APPLIANCES ---------------- */

export function Appliances() {
  const { openQuickView } = useShop();

  return (
    <section id="appliances" className="bg-graphite py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-light">Beyond furniture.</p>
            <h2 className="display mt-7 text-4xl md:text-5xl">
              Home appliances
              <br />
              for modern living.
            </h2>
            <p className="mt-7 max-w-sm text-[15px] leading-relaxed text-ivory/65">
              Kitchen and laundry essentials chosen to sit quietly inside a considered interior —
              built in, flush, and finished to match the rest of the room.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-px bg-ivory/12">
              {applianceSupport.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => openQuickView(product)}
                  className="group bg-graphite p-4 text-left transition-colors hover:bg-graphite-soft"
                >
                  <div className="aspect-square overflow-hidden bg-graphite-deep">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      width={900}
                      height={900}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-[12.5px] leading-snug font-semibold">{product.name}</p>
                  <p className="mt-1.5 text-[11px] text-walnut">{formatPrice(product.price)}</p>
                </button>
              ))}
            </div>

            <a
              href="#complete-your-home"
              className="group mt-11 inline-flex items-center gap-3 border border-ivory/25 px-7 py-4 text-[12px] font-bold tracking-[0.18em] uppercase transition-colors hover:border-walnut hover:text-walnut"
            >
              Explore appliances
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </a>
          </Reveal>

          <Reveal delay={120} className="relative">
            <img
              src={spaceAppliances}
              alt="Modern kitchen with integrated HOMEZO appliances"
              loading="lazy"
              width={1000}
              height={800}
              className="h-[320px] w-full object-cover md:h-[440px]"
            />
            <button
              type="button"
              onClick={() => openQuickView(applianceLead)}
              className="group mt-3 flex w-full items-center gap-5 border border-ivory/15 bg-graphite-deep p-5 text-left transition-colors hover:border-walnut/50"
            >
              <img
                src={applianceLead.image}
                alt={applianceLead.name}
                loading="lazy"
                width={1000}
                height={1200}
                className="h-28 w-24 shrink-0 object-cover"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[10.5px] tracking-[0.2em] text-walnut uppercase">
                  {applianceLead.category}
                </span>
                <span className="display mt-2 block text-2xl">{applianceLead.name}</span>
                <span className="mt-2 block text-sm text-ivory/60">
                  {formatPrice(applianceLead.price)}
                </span>
              </span>
              <ArrowRight
                className="size-5 shrink-0 text-walnut transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 08 · COMPLETE YOUR HOME ---------------- */

export function CompleteYourHome() {
  return (
    <section id="complete-your-home" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,0.7fr)]">
          <Reveal className="flex flex-col justify-between bg-graphite-deep p-8 text-ivory md:p-11">
            <div>
              <p className="eyebrow eyebrow-light">Together</p>
              <h2 className="display mt-7 text-3xl md:text-[2.6rem]">Complete your home.</h2>
              <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-ivory/65">
                Furniture and appliances designed to work beautifully together.
              </p>
            </div>
            <a
              href="#best-sellers"
              className="group mt-10 inline-flex items-center gap-3 self-start bg-walnut px-7 py-4 text-[12px] font-bold tracking-[0.18em] text-graphite-deep uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-walnut-light"
            >
              Explore collection
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </a>
          </Reveal>

          <Reveal delay={80} className="group overflow-hidden">
            <img
              src={complete1}
              alt="Open-plan home with dining table, sofa and integrated kitchen"
              loading="lazy"
              width={1600}
              height={1000}
              className="h-64 w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] md:h-full"
            />
          </Reveal>

          <Reveal delay={160} className="group overflow-hidden">
            <img
              src={complete2}
              alt="Kitchen detail with built-in oven and walnut cabinetry"
              loading="lazy"
              width={900}
              height={1100}
              className="h-64 w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] md:h-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 09 · OUR PHILOSOPHY ---------------- */

export function Philosophy() {
  return (
    <section id="philosophy" className="bg-graphite py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-light">Our philosophy</p>
            <h2 className="display mt-8 text-4xl md:text-6xl">
              Home should feel
              <br />
              like your own.
            </h2>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-ivory/65">
              We start with the room, not the catalogue. Every piece is chosen for proportion,
              material and the way it behaves over years of ordinary use.
            </p>

            <ul className="mt-12 max-w-md divide-y divide-ivory/12 border-y border-ivory/12">
              {philosophyPillars.map((pillar, index) => (
                <li key={pillar} className="flex items-baseline gap-6 py-4">
                  <span className="font-display text-sm text-walnut">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[12px] font-bold tracking-[0.24em] uppercase">{pillar}</span>
                </li>
              ))}
            </ul>

            <a
              href="#showroom"
              className="group mt-11 inline-flex items-center gap-3 border border-ivory/25 px-7 py-4 text-[12px] font-bold tracking-[0.18em] uppercase transition-colors hover:border-walnut hover:text-walnut"
            >
              Discover our story
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </a>
          </Reveal>

          <Reveal delay={140} className="group overflow-hidden">
            <img
              src={philosophyImg}
              alt="Cream armchair and walnut side table in a dark, quiet interior"
              loading="lazy"
              width={1200}
              height={1400}
              className="h-[420px] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] lg:h-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 10 · CUSTOMER STORIES ---------------- */

export function CustomerStories() {
  const [index, setIndex] = useState(0);
  const total = customerStorySlots.length;
  const slot = customerStorySlots[index];

  if (!slot) return null;

  return (
    <section className="bg-ivory-dim py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Customer stories</p>
            <h2 className="display mt-6 text-3xl md:text-5xl">In their own homes.</h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-display text-sm text-graphite/60">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <div className="flex gap-2">
              <CarouselButton
                label="Previous story"
                onClick={() => setIndex((current) => (current - 1 + total) % total)}
              >
                <ArrowLeft className="size-4" strokeWidth={1.5} />
              </CarouselButton>
              <CarouselButton
                label="Next story"
                onClick={() => setIndex((current) => (current + 1) % total)}
              >
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </CarouselButton>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12 grid gap-0 border border-graphite/15 bg-ivory md:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)]">
          <div className="grid min-h-[240px] place-items-center border-b border-dashed border-graphite/25 bg-ivory-dim px-8 py-12 text-center md:border-r md:border-b-0">
            <p className="text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
              Customer photo
              <br />
              awaiting upload
            </p>
          </div>
          <div className="flex flex-col justify-center px-7 py-12 md:px-12">
            <p className="text-[11px] tracking-[0.22em] text-walnut-deep uppercase">{slot.label}</p>
            <p className="display mt-6 max-w-xl text-2xl leading-snug text-graphite/45 md:text-[2rem]">
              This slot is reserved for a verified HOMEZO customer story. No testimonials were
              supplied with the project, so nothing has been written on their behalf.
            </p>
            <div className="hairline my-8 max-w-xs" />
            <p className="text-[12px] tracking-[0.2em] text-muted-foreground uppercase">
              Customer name — Location
            </p>
          </div>
        </Reveal>

        <p className="mt-8 text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
          Placeholder — add real, consented customer stories before launch.
        </p>
      </div>
    </section>
  );
}

/* ---------------- 11 · HOMEZO AT HOME ---------------- */

const gallery = [
  { src: gal1, alt: "Linen armchair and books in warm afternoon light", span: "row-span-2" },
  { src: gal2, alt: "Dining table styled with ceramics and dried flowers", span: "" },
  { src: gal3, alt: "Walnut sideboard styled with a lamp and framed print", span: "" },
  { src: gal4, alt: "Bedroom corner with linen bedding and walnut nightstand", span: "row-span-2" },
  { src: gal5, alt: "Kitchen counter with espresso machine and ceramic cups", span: "" },
  { src: gal6, alt: "Living room floor with jute rug and low walnut table", span: "" },
];

export function AtHome() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">HOMEZO at home</p>
            <h2 className="display mt-6 text-3xl md:text-5xl">Spaces, pieces and inspiration.</h2>
          </div>
          <a
            href="#top"
            className="link-underline text-[11px] font-bold tracking-[0.22em] text-walnut-deep uppercase"
          >
            @homezo
          </a>
        </Reveal>

        <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[180px] md:grid-cols-4">
          {gallery.map((item, index) => (
            <Reveal
              key={item.alt}
              delay={index * 60}
              className={cn("group overflow-hidden bg-ivory-dim", item.span)}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                width={1000}
                height={1000}
                className="size-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 12 · SHOWROOM ---------------- */

export function Showroom() {
  return (
    <section id="showroom" className="bg-ivory pb-24 md:pb-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-0 border border-graphite/15 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <Reveal className="group overflow-hidden">
            <img
              src={showroomImg}
              alt="HOMEZO showroom floor with sofas and dining sets under warm spotlights"
              loading="lazy"
              width={1400}
              height={1000}
              className="h-72 w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] lg:h-full"
            />
          </Reveal>

          <Reveal delay={100} className="flex flex-col justify-center px-7 py-12 md:px-12 md:py-16">
            <p className="eyebrow">Showroom</p>
            <h2 className="display mt-7 text-3xl md:text-[2.8rem]">
              See HOMEZO
              <br />
              in person.
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Sit on the sofas, open the drawers, compare the finishes. Showroom details will be
              published here once confirmed.
            </p>

            <dl className="mt-10 space-y-5 border-t border-dashed border-graphite/25 pt-8">
              {[
                ["Location", "To be confirmed"],
                ["Opening hours", "To be confirmed"],
                ["Contact", "To be confirmed"],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 sm:grid-cols-[minmax(0,140px)_1fr]">
                  <dt className="text-[10.5px] tracking-[0.2em] text-muted-foreground uppercase">
                    {label}
                  </dt>
                  <dd className="text-[14px] text-graphite/50">{value}</dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              disabled
              className="group mt-10 inline-flex cursor-not-allowed items-center gap-3 self-start border border-graphite/20 px-7 py-4 text-[12px] font-bold tracking-[0.18em] text-graphite/40 uppercase"
            >
              Visit showroom
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </button>
            <p className="mt-4 text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              Enabled once showroom information is supplied.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 13 · FINAL CTA ---------------- */

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-graphite-deep py-24 text-ivory md:py-32">
      <div className="absolute inset-0 opacity-25">
        <img
          src={roomWeek}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1920}
          height={1080}
          className="size-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-graphite-deep/80" />

      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end">
        <Reveal>
          <h2 className="display text-4xl md:text-6xl">
            Let&apos;s make your
            <br />
            home feel right.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="max-w-sm text-[15px] leading-relaxed text-ivory/65">
            Explore furniture and home appliances designed for modern everyday living.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#best-sellers"
              className="inline-flex items-center justify-center bg-walnut px-8 py-4 text-[12px] font-bold tracking-[0.18em] text-graphite-deep uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-walnut-light"
            >
              Shop furniture
            </a>
            <a
              href="#appliances"
              className="inline-flex items-center justify-center border border-ivory/25 px-8 py-4 text-[12px] font-bold tracking-[0.18em] uppercase transition-colors hover:border-walnut hover:text-walnut"
            >
              Explore appliances
            </a>
          </div>
          <p className="mt-6 text-[10px] tracking-[0.16em] text-ivory/35 uppercase">
            {PLACEHOLDER_NOTE}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
