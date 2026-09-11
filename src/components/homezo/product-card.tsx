import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice, type Product } from "@/lib/homezo-data";
import { useShop } from "@/lib/shop-store";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { toggleWishlist, isWished, openQuickView } = useShop();
  const wished = isWished(product.id);

  return (
    <article className={cn("group border border-graphite/12 bg-ivory", className)}>
      <div className="relative aspect-4/5 overflow-hidden bg-ivory-dim">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={1000}
          height={1000}
          className="absolute inset-0 size-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:opacity-0"
        />
        <img
          src={product.hoverImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1000}
          height={1000}
          className="absolute inset-0 size-full scale-[1.04] object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />

        <button
          type="button"
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 grid size-9 place-items-center bg-ivory/85 text-graphite backdrop-blur-sm transition-colors hover:text-walnut-deep"
        >
          <Heart className={cn("size-4", wished && "fill-walnut text-walnut")} strokeWidth={1.5} />
        </button>

        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="absolute inset-x-0 bottom-0 translate-y-full bg-graphite-deep/92 py-3.5 text-[11px] font-bold tracking-[0.2em] text-ivory uppercase backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 focus-visible:translate-y-0"
        >
          Quick view
        </button>
      </div>

      <div className="flex items-start justify-between gap-3 px-4 py-4">
        <div className="min-w-0">
          <h3 className="truncate text-[14px] font-semibold tracking-[0.02em]">{product.name}</h3>
          <p className="mt-1 text-[10.5px] tracking-[0.18em] text-muted-foreground uppercase">
            {product.category}
          </p>
        </div>
        <p className="shrink-0 text-[14px] text-walnut-deep">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
