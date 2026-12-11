import * as Dialog from "@radix-ui/react-dialog";
import { Heart, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import {
  COMFORTS,
  MAX_CATALOG_PRICE,
  SUPPORTS,
  filterProducts,
  formatCOP,
  products,
  sortProducts,
  type CatalogSort,
  type Comfort,
  type Product,
  type Support,
} from "@/data/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";
import { ProductDetails } from "@/components/product-details";

interface FilterPanelProps {
  supports: Support[];
  comforts: Comfort[];
  maxPrice: number | null;
  onMaxPriceChange: (value: number | null) => void;
  onToggleSupport: (support: Support) => void;
  onToggleComfort: (comfort: Comfort) => void;
  onClear: () => void;
}

function FilterPanel({
  supports,
  comforts,
  maxPrice,
  onMaxPriceChange,
  onToggleSupport,
  onToggleComfort,
  onClear,
}: FilterPanelProps) {
  const activeCount = supports.length + comforts.length + (maxPrice === null ? 0 : 1);
  const priceRangeId = useId();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">Filtrar colección</h3>
        {activeCount > 0 ? (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-semibold text-gold-dark underline decoration-gold/50 underline-offset-4 hover:text-foreground"
          >
            Limpiar
          </button>
        ) : null}
      </div>
      <fieldset className="mt-7">
        <legend className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Tipo de soporte
        </legend>
        <div className="mt-4 space-y-3">
          {SUPPORTS.map((support) => {
            const count = products.filter((product) => product.support === support).length;
            return (
              <label key={support} className="group flex cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={supports.includes(support)}
                  onChange={() => onToggleSupport(support)}
                  className="size-4 shrink-0 accent-gold-dark"
                />
                <span className="flex-1 text-foreground group-hover:text-gold-dark">{support}</span>
                <span className="text-xs tabular-nums text-muted-foreground">{count}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <fieldset className="mt-8 border-t border-border pt-7">
        <legend className="pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Experiencia de confort
        </legend>
        <div className="mt-4 space-y-3">
          {COMFORTS.map((comfort) => {
            const count = products.filter((product) => product.comforts.includes(comfort)).length;
            return (
              <label key={comfort} className="group flex cursor-pointer items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={comforts.includes(comfort)}
                  onChange={() => onToggleComfort(comfort)}
                  className="mt-0.5 size-4 shrink-0 accent-gold-dark"
                />
                <span className="flex-1 leading-5 text-foreground group-hover:text-gold-dark">
                  {comfort}
                </span>
                <span className="text-xs tabular-nums text-muted-foreground">{count}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <fieldset className="mt-8 border-t border-border pt-7">
        <legend className="pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Precio máximo de prueba
        </legend>
        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
          <span className="text-muted-foreground">Hasta</span>
          <output className="font-bold text-foreground" htmlFor={priceRangeId}>
            {formatCOP(maxPrice ?? MAX_CATALOG_PRICE)}
          </output>
        </div>
        <input
          id={priceRangeId}
          type="range"
          min="900000"
          max={MAX_CATALOG_PRICE}
          step="100000"
          value={maxPrice ?? MAX_CATALOG_PRICE}
          onChange={(event) => {
            const value = Number(event.target.value);
            onMaxPriceChange(value >= MAX_CATALOG_PRICE ? null : value);
          }}
          className="mt-4 w-full accent-gold-dark"
          aria-label="Precio máximo en pesos colombianos"
        />
        <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
          <span>$900 mil</span>
          <span>$1,5 millones</span>
        </div>
      </fieldset>
      <div className="mt-8 rounded-xl bg-gold-soft p-4">
        <p className="font-display text-xl leading-tight text-foreground">¿No sabes cuál elegir?</p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Empieza por el soporte: los resortes encapsulados aíslan mejor el movimiento.
        </p>
      </div>
    </div>
  );
}

export function Catalog() {
  const [query, setQuery] = useState("");
  const [supports, setSupports] = useState<Support[]>([]);
  const [comforts, setComforts] = useState<Comfort[]>([]);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sort, setSort] = useState<CatalogSort>("featured");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("homipet-favorites");
      if (saved) setFavorites(JSON.parse(saved) as string[]);
    } catch {
      // Los favoritos siguen funcionando durante la sesión si el navegador bloquea el almacenamiento.
    }
    setFavoritesReady(true);
  }, []);

  useEffect(() => {
    if (!favoritesReady) return;
    try {
      window.localStorage.setItem("homipet-favorites", JSON.stringify(favorites));
    } catch {
      // No interrumpimos la navegación cuando el almacenamiento no está disponible.
    }
  }, [favorites, favoritesReady]);

  const filteredProducts = useMemo(() => {
    const filtered = filterProducts(products, {
      query,
      supports,
      comforts,
      favoritesOnly,
      favorites,
      maxPrice,
    });
    return sortProducts(filtered, sort);
  }, [query, supports, comforts, favoritesOnly, favorites, maxPrice, sort]);

  const toggleSupport = (support: Support) => {
    setSupports((current) =>
      current.includes(support) ? current.filter((item) => item !== support) : [...current, support],
    );
  };

  const toggleComfort = (comfort: Comfort) => {
    setComforts((current) =>
      current.includes(comfort) ? current.filter((item) => item !== comfort) : [...current, comfort],
    );
  };

  const clearFilters = () => {
    setSupports([]);
    setComforts([]);
    setMaxPrice(null);
    setQuery("");
    setFavoritesOnly(false);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const filterPanel = (
    <FilterPanel
      supports={supports}
      comforts={comforts}
      maxPrice={maxPrice}
      onMaxPriceChange={setMaxPrice}
      onToggleSupport={toggleSupport}
      onToggleComfort={toggleComfort}
      onClear={clearFilters}
    />
  );

  const activeFilterCount = supports.length + comforts.length + (maxPrice === null ? 0 : 1);

  return (
    <section id="catalogo" className="scroll-mt-20 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-kicker">La colección</p>
            <h2 className="section-title mt-3">Encuentra tu forma de descansar.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              Compara materiales, soporte y acabados. Guarda tus favoritos para decidir con calma.
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            <span className="font-display text-4xl text-foreground">05</span> modelos para explorar
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-y border-border py-4 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Buscar colchones</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca por modelo o característica…"
              className="h-12 w-full rounded-full border border-input bg-card pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-gold-dark focus:ring-2 focus:ring-gold/30"
            />
          </label>
          <Dialog.Root open={filtersOpen} onOpenChange={setFiltersOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-bold text-foreground lg:hidden"
              >
                <SlidersHorizontal className="size-4" />
                Filtros
                {activeFilterCount > 0 ? (
                  <span className="grid size-5 place-items-center rounded-full bg-gold text-[10px] text-night">
                    {activeFilterCount}
                  </span>
                ) : null}
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-night/60 backdrop-blur-sm" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-[88%] max-w-sm overflow-y-auto bg-card p-6 shadow-dialog">
                <div className="mb-8 flex items-center justify-between">
                  <Dialog.Title className="font-display text-3xl">Filtros</Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="grid size-10 place-items-center rounded-full bg-secondary text-foreground"
                      aria-label="Cerrar filtros"
                    >
                      <X className="size-5" />
                    </button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">Filtra la colección de colchones</Dialog.Description>
                {filterPanel}
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="mt-8 w-full rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
                  >
                    Ver {filteredProducts.length} {filteredProducts.length === 1 ? "modelo" : "modelos"}
                  </button>
                </Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <label className="flex h-12 items-center justify-between gap-3 rounded-full border border-border bg-card px-5 text-sm sm:justify-start">
            <span className="text-muted-foreground">Ordenar</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as CatalogSort)}
              className="cursor-pointer bg-transparent font-bold text-foreground outline-none"
              aria-label="Ordenar productos"
            >
              <option value="featured">Destacados</option>
              <option value="name">Nombre A–Z</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>
          </label>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[240px_1fr] xl:gap-12">
          <aside className="sticky top-24 hidden rounded-2xl border border-border bg-card p-6 lg:block">
            {filterPanel}
          </aside>
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {filteredProducts.length} {filteredProducts.length === 1 ? "modelo" : "modelos"}
              </p>
              <button
                type="button"
                onClick={() => setFavoritesOnly((current) => !current)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-bold text-foreground transition hover:border-gold-dark",
                  favoritesOnly && "border-gold bg-gold-soft",
                )}
                aria-pressed={favoritesOnly}
              >
                <Heart className={cn("size-4", favoritesOnly && "fill-current text-gold-dark")} />
                Mis favoritos
                <span className="tabular-nums text-muted-foreground">({favorites.length})</span>
              </button>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    favorite={favorites.includes(product.id)}
                    onToggleFavorite={toggleFavorite}
                    onOpen={setSelectedProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="grid min-h-96 place-items-center rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                <div className="max-w-sm">
                  <Search className="mx-auto size-8 text-gold-dark" />
                  <h3 className="mt-5 font-display text-3xl">No encontramos ese descanso</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Prueba otra búsqueda o quita algunos filtros para volver a ver la colección.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
                  >
                    Ver todos los modelos
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <ProductDetails
        product={selectedProduct}
        favorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
