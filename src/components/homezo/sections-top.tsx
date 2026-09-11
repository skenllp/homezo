import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import heroVideo from "@/assets/homezo-hero.mp4.asset.json";
import heroPoster from "@/assets/hero-poster.jpg.asset.json";
import { Reveal } from "@/components/homezo/reveal";
import { ProductCard } from "@/components/homezo/product-card";
import {
  bestSellers,
  editProducts,
  formatPrice,
  PLACEHOLDER_NOTE,
  principles,
  spaces,
} from "@/lib/homezo-data";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

/* ---------------- 01 · CINEMATIC HERO ---------------- */

export function Hero() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const idle = window.setTimeout(() => setShowVideo(true), 300);
    return () => window.clearTimeout(idle);
  }, []);

  return (
    <section id="top" className="relative min-h-[92svh] overflow-hidden bg-graphite-deep">
      <img
        src={heroPoster.url}
        alt="Modern living room interior at dusk"
        width={1280}
        height={720}
        className="absolute inset-0 size-full object-cover object-[60%_center]"
      />
      {showVideo && (
        <video
          src={heroVideo.url}
          poster={heroPoster.url}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover object-[60%_center]"
        />
      )}

      <div className="absolute inset-0 bg-graphite-deep/55" />
      <div className="absolute inset-0 bg-linear-to-tr from-graphite-deep via-graphite-deep/45 to-transparent" />

      <div className="relative mx-auto flex min-h-[92svh] max-w-[1400px] flex-col justify-end px-5 pt-32 pb-16 md:px-10 md:pb-24">
        <Reveal className="max-w-2xl">
          <p className="eyebrow eyebrow-light">HOMEZO — Furniture &amp; Home Appliances</p>
          <h1 className="display mt-7 text-[13vw] leading-[0.98] text-ivory sm:text-6xl md:text-7xl lg:text-[5.6rem]">
            Furnish your
            <br />
            way of living.
          </h1>
          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-ivory/70 md:text-base">
            Thoughtfully selected furniture and home appliances for modern everyday living.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#best-sellers"
              className="inline-flex items-center justify-center bg-walnut px-8 py-4 text-[12px] font-bold tracking-[0.18em] text-graphite-deep uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-walnut-light"
            >
              Explore collection
            </a>
            <a
              href="#philosophy"
              className="group inline-flex items-center justify-center gap-3 border border-ivory/25 px-8 py-4 text-[12px] font-bold tracking-[0.18em] text-ivory uppercase transition-colors hover:border-walnut hover:text-walnut"
            >
              Discover HOMEZO
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 hidden items-center gap-3 md:flex">
          <span className="scroll-hint h-8 w-px bg-walnut/70" />
          <span className="text-[10px] tracking-[0.3em] text-ivory/45 uppercase">Scroll</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 02 · THE HOMEZO APPROACH ---------------- */

export function Approach() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-24">
          <Reveal>
            <p className="eyebrow">The HOMEZO Approach</p>
            <h2 className="display mt-7 text-4xl md:text-5xl lg:text-[3.4rem]">
              Designed for
              <br />
              everyday living.
            </h2>
            <p className="mt-7 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Furniture and home essentials selected around comfort, quality, function and modern
              living.
            </p>
          </Reveal>

          <Reveal className="lg:pt-6" delay={120}>
            <div className="grid gap-px bg-graphite/12 sm:grid-cols-3">
              {principles.map((principle) => (
                <div key={principle.index} className="bg-ivory px-1 pt-8 sm:px-7 sm:pt-2 sm:pb-2">
                  <p className="font-display text-3xl text-walnut-deep">{principle.index}</p>
                  <h3 className="mt-5 text-[12px] font-bold tracking-[0.24em] uppercase">
                    {principle.title}
                  </h3>
                  <p className="mt-4 max-w-[26ch] text-[13.5px] leading-relaxed text-muted-foreground">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 03 · SHOP BY SPACE ---------------- */

export function ShopBySpace() {
  const [lead, ...rest] = spaces;

  return (
    <section id="shop-by-space" className="bg-ivory pb-24 md:pb-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Shop by space</p>
            <h2 className="display mt-6 text-3xl md:text-5xl">Room by room.</h2>
          </div>
          <a
            href="#best-sellers"
            className="link-underline text-[11px] font-bold tracking-[0.22em] text-walnut-deep uppercase"
          >
            View all spaces
          </a>
        </Reveal>

        <div className="mt-12 hidden gap-3 lg:grid lg:grid-cols-4 lg:grid-rows-2">
          {lead && <SpaceTile space={lead} className="col-span-2 row-span-2" large />}
          {rest.map((space, index) => (
            <SpaceTile key={space.id} space={space} delay={80 * (index + 1)} />
          ))}
        </div>

        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 lg:hidden">
          {spaces.map((space) => (
            <SpaceTile
              key={space.id}
              space={space}
              className="min-w-[78%] snap-start first:min-w-[88%]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpaceTile({
  space,
  className,
  large = false,
  delay = 0,
}: {
  space: (typeof spaces)[number];
  className?: string;
  large?: boolean;
  delay?: number;
}) {
  return (
    <Reveal
      as="a"
      delay={delay}
      className={cn(
        "group relative block overflow-hidden bg-graphite",
        large ? "min-h-[420px]" : "min-h-[240px]",
        className,
      )}
    >
      <img
        src={space.image}
        alt={`${space.name} furniture at HOMEZO`}
        loading="lazy"
        width={1600}
        height={1200}
        className="absolute inset-0 size-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-linear-to-t from-graphite-deep/90 via-graphite-deep/20 to-transparent transition-opacity duration-500 group-hover:from-graphite-deep/95" />
      <div className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 md:p-7">
        <h3 className={cn("display text-ivory", large ? "text-3xl md:text-4xl" : "text-xl md:text-2xl")}>
          {space.name}
        </h3>
        <div className="mt-3 flex items-center gap-3 text-[10.5px] tracking-[0.2em] text-ivory/70 uppercase">
          <span>Explore</span>
          <ArrowRight
            className="size-4 text-walnut transition-transform duration-500 group-hover:translate-x-1.5"
            strokeWidth={1.5}
          />
        </div>
      </div>
    </Reveal>
  );
}

/* ---------------- 04 · THE HOMEZO EDIT ---------------- */

export function HomezoEdit() {
  const { openQuickView } = useShop();
  const [index, setIndex] = useState(0);
  const total = editProducts.length;
  const product = editProducts[index];

  const go = useCallback(
    (direction: number) => setIndex((current) => (current + direction + total) % total),
    [total],
  );

  if (!product) return null;

  return (
    <section className="bg-ivory-dim py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="relative overflow-hidden bg-ivory">
            <div className="relative aspect-4/3 lg:aspect-16/11">
              {editProducts.map((item, itemIndex) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className={cn(
                    "absolute inset-0 size-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    itemIndex === index ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
                  )}
                />
              ))}
            </div>
          </Reveal>

          <Reveal className="flex flex-col justify-between" delay={100}>
            <div>
              <div className="flex items-center justify-between">
                <p className="eyebrow">The HOMEZO Edit</p>
                <p className="font-display text-sm text-graphite/60">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </p>
              </div>

              <h2 className="display mt-10 text-4xl md:text-5xl">{product.name}</h2>
              <p className="mt-4 text-[11px] tracking-[0.22em] text-walnut-deep uppercase">
                {product.category}
              </p>
              <div className="hairline my-8" />
              <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                {product.description}
              </p>
              <p className="mt-9 font-display text-3xl">{formatPrice(product.price)}</p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openQuickView(product)}
                className="group inline-flex items-center gap-3 bg-graphite-deep px-7 py-4 text-[12px] font-bold tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut hover:text-graphite-deep"
              >
                View product
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
              </button>
              <div className="flex items-center gap-2">
                <CarouselButton label="Previous piece" onClick={() => go(-1)}>
                  <ArrowLeft className="size-4" strokeWidth={1.5} />
                </CarouselButton>
                <CarouselButton label="Next piece" onClick={() => go(1)}>
                  <ArrowRight className="size-4" strokeWidth={1.5} />
                </CarouselButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CarouselButton({
  children,
  label,
  onClick,
  tone = "dark",
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  tone?: "dark" | "light";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "grid size-11 place-items-center border transition-colors",
        tone === "dark"
          ? "border-graphite/25 text-graphite hover:border-walnut hover:text-walnut-deep"
          : "border-ivory/25 text-ivory hover:border-walnut hover:text-walnut",
      )}
    >
      {children}
    </button>
  );
}

/* ---------------- 05 · BEST SELLERS ---------------- */

export function BestSellers() {
  const [filter, setFilter] = useState<"all" | "Living Room" | "Dining">("all");
  const visible = bestSellers.filter((product) => filter === "all" || product.category === filter);

  return (
    <section id="best-sellers" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Best sellers</p>
            <h2 className="display mt-6 text-3xl md:text-5xl">Pieces people keep choosing.</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["all", "Living Room", "Dining"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={cn(
                  "border px-4 py-2.5 text-[10.5px] font-bold tracking-[0.18em] uppercase transition-colors",
                  filter === option
                    ? "border-graphite-deep bg-graphite-deep text-ivory"
                    : "border-graphite/20 text-graphite/70 hover:border-walnut hover:text-walnut-deep",
                )}
              >
                {option === "all" ? "All" : option}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:hidden">
          {visible.map((product) => (
            <div key={product.id} className="min-w-[74%] snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <p className="mt-10 text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
          {PLACEHOLDER_NOTE}
        </p>
      </div>
    </section>
  );
}

export { ArrowUpRight };
