import { ArrowUpRight, Heart, MessageCircle } from "lucide-react";
import { productWhatsappLink } from "@/data/contact";
import { formatCOP, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (product: Product) => void;
}

export function ProductCard({
  product,
  favorite,
  onToggleFavorite,
  onOpen,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="block h-full w-full cursor-pointer"
          aria-label={`Ver detalles de ${product.name}`}
        >
          <img
            src={product.image}
            alt={`Colchón HOMIPET ${product.name}`}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </button>
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-night/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-gold backdrop-blur-sm">
            {product.badge}
          </span>
        ) : null}
        <div className="absolute right-4 top-4 flex gap-2">
          <a
            href={productWhatsappLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-10 place-items-center rounded-full border border-border bg-card/90 text-whatsapp shadow-card backdrop-blur transition hover:scale-105 hover:border-whatsapp"
            aria-label={`Consultar por WhatsApp el precio y las medidas del colchón ${product.name}`}
          >
            <MessageCircle className="size-4" />
          </a>
          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            className={cn(
              "grid size-10 place-items-center rounded-full border border-border bg-card/90 text-foreground shadow-card backdrop-blur transition hover:scale-105",
              favorite && "border-gold bg-gold text-night",
            )}
            aria-label={favorite ? `Quitar ${product.name} de favoritos` : `Guardar ${product.name} en favoritos`}
            aria-pressed={favorite}
          >
            <Heart className={cn("size-4", favorite && "fill-current")} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">
          {product.support}
        </p>
        <h3 className="font-display text-3xl leading-none text-foreground">{product.name}</h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <span className="block text-[10px] text-muted-foreground">Precio de prueba · medidas a consultar</span>
            <span className="mt-1 block text-base font-extrabold tabular-nums text-foreground">
              {formatCOP(product.price)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition hover:bg-night-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Ver detalles
            <ArrowUpRight className="size-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
