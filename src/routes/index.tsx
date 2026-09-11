import { createFileRoute } from "@tanstack/react-router";

import {
  CartDrawer,
  Footer,
  Header,
  QuickViewDialog,
  SearchOverlay,
} from "@/components/homezo/chrome";
import {
  Approach,
  BestSellers,
  Hero,
  HomezoEdit,
  ShopBySpace,
} from "@/components/homezo/sections-top";
import {
  Appliances,
  AtHome,
  CompleteYourHome,
  CustomerStories,
  FinalCta,
  Philosophy,
  RoomOfTheWeek,
  Showroom,
} from "@/components/homezo/sections-bottom";
import { ShopProvider } from "@/lib/shop-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HOMEZO — Furniture & Home Appliances for Modern Living" },
      {
        name: "description",
        content:
          "HOMEZO curates furniture and home appliances built around comfort, quality and modern everyday living. Explore sofas, dining, bedroom and appliances.",
      },
      { property: "og:title", content: "HOMEZO — Furniture & Home Appliances" },
      {
        property: "og:description",
        content:
          "Thoughtfully selected furniture and home appliances for modern everyday living.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "HOMEZO",
          description: "Furniture & Home Appliances for modern everyday living.",
          url: "/",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ShopProvider>
      <div className="min-h-screen bg-ivory">
        <Header />
        <main>
          <Hero />
          <Approach />
          <ShopBySpace />
          <HomezoEdit />
          <BestSellers />
          <RoomOfTheWeek />
          <Appliances />
          <CompleteYourHome />
          <Philosophy />
          <CustomerStories />
          <AtHome />
          <Showroom />
          <FinalCta />
        </main>
        <Footer />
        <SearchOverlay />
        <CartDrawer />
        <QuickViewDialog />
      </div>
    </ShopProvider>
  );
}
