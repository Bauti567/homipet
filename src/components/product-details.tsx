import * as Dialog from "@radix-ui/react-dialog";
import { Check, Heart, MessageCircle, ShieldCheck, X } from "lucide-react";
import { productWhatsappLink } from "@/data/contact";
import { formatCOP, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductDetailsProps {
  product: Product | null;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

export function ProductDetails({
  product,
  favorite,
  onToggleFavorite,
  onClose,
}: ProductDetailsProps) {
  return (
    <Dialog.Root open={product !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-night/75 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        {product ? (
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 grid max-h-[92vh] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 grid-rows-[auto_1fr] overflow-hidden rounded-2xl border border-border bg-card shadow-dialog data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 md:grid-cols-2 md:grid-rows-1">
            <Dialog.Close asChild>
              <button
                type="button"
                className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-night/90 text-on-night transition hover:bg-night-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label="Cerrar detalles"
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
            <div className="relative min-h-56 overflow-hidden bg-secondary md:min-h-[620px]">
              <img
                src={product.image}
                alt={`Colchón HOMIPET ${product.name}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent p-6 pt-20">
                <span className="rounded-full border border-gold/50 bg-night/75 px-3 py-1.5 text-xs font-bold text-gold backdrop-blur">
                  {product.support}
                </span>
              </div>
            </div>
            <div className="overflow-y-auto p-6 sm:p-8 md:p-10">
              <Dialog.Title className="pr-10 font-display text-5xl leading-none text-foreground sm:text-6xl">
                {product.name}
              </Dialog.Title>
              <Dialog.Description className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-gold-dark">
                {product.eyebrow}
              </Dialog.Description>
              <p className="mt-5 text-base leading-7 text-muted-foreground">{product.description}</p>

              {product.warranty ? (
                <div className="mt-6 flex items-center gap-3 rounded-xl border border-gold/40 bg-gold-soft p-4 text-sm font-bold text-foreground">
                  <ShieldCheck className="size-6 shrink-0 text-gold-dark" />
                  {product.warranty}
                </div>
              ) : null}

              <div className="mt-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-foreground">
                  Construcción y acabados
                </h3>
                <dl className="mt-3 divide-y divide-border border-y border-border">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-[110px_1fr] gap-4 py-3 text-sm">
                      <dt className="text-muted-foreground">{spec.label}</dt>
                      <dd className="font-semibold text-foreground">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold-dark" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl bg-secondary p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Precio de prueba · medidas a consultar</p>
                    <p className="mt-1 font-display text-3xl tabular-nums text-foreground">
                      {formatCOP(product.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border border-foreground px-4 py-3 text-xs font-bold text-foreground transition hover:bg-primary hover:text-primary-foreground",
                      favorite && "border-gold bg-gold text-night",
                    )}
                    aria-pressed={favorite}
                  >
                    <Heart className={cn("size-4", favorite && "fill-current")} />
                    {favorite ? "Guardado" : "Guardar"}
                  </button>
                </div>
                <a
                  href={productWhatsappLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-whatsapp px-6 py-4 text-sm font-bold text-whatsapp-foreground transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <MessageCircle className="size-5 shrink-0" />
                  Consultar precios y medidas por WhatsApp
                </a>
                <p className="mt-3 text-center text-[11px] text-muted-foreground">
                  Los precios visibles son montos de prueba en pesos colombianos.
                </p>
              </div>
            </div>
          </Dialog.Content>
        ) : null}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
