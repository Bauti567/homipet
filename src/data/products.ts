import superWImage from "@/assets/super-w-producto.jpg.asset.json";
import linealImage from "@/assets/lineal-producto.jpg.asset.json";
import pocketImage from "@/assets/pocket-producto.jpg.asset.json";
import zafiroImage from "@/assets/zafiro-producto.jpg.asset.json";
import europeoImage from "@/assets/europeo-producto.jpg.asset.json";

export const SUPPORTS = ["Resortes", "Espuma", "Resortes encapsulados"] as const;
export const COMFORTS = [
  "Doble cara",
  "Triple acolchado",
  "Pillow top",
  "Independencia de movimiento",
] as const;

export type Support = (typeof SUPPORTS)[number];
export type Comfort = (typeof COMFORTS)[number];

export interface Product {
  id: string;
  name: string;
  eyebrow: string;
  price: number;
  description: string;
  support: Support;
  comforts: Comfort[];
  features: string[];
  specs: Array<{ label: string; value: string }>;
  image: string;
  badge?: string;
  warranty?: string;
}

export const products: Product[] = [
  {
    id: "super-w",
    name: "Súper W",
    eyebrow: "Equilibrio en ambas caras",
    price: 899000,
    description:
      "Un descanso versátil con núcleo de resortes y el mismo confort acolchado en ambos lados.",
    support: "Resortes",
    comforts: ["Doble cara"],
    features: ["Núcleo de resortes tipo parrilla", "Tela Yacar", "Doble cara"],
    specs: [
      { label: "Núcleo", value: "Resortes tipo parrilla" },
      { label: "Suavizante", value: "7 cm en ambas caras" },
      { label: "Casata", value: "8,5 cm en ambos lados" },
      { label: "Acabado", value: "Tapa en tela Yacar" },
    ],
    image: superWImage.url,
    badge: "Doble cara",
  },
  {
    id: "lineal-pillow-top",
    name: "Lineal Pillow Top",
    eyebrow: "Suavidad envolvente",
    price: 1199000,
    description:
      "Capas de espuma y una tapa de triple acolchado para una sensación mullida y acogedora.",
    support: "Espuma",
    comforts: ["Triple acolchado", "Pillow top"],
    features: ["Espuma de 14 cm", "Triple acolchado", "Suavizante de 7 cm"],
    specs: [
      { label: "Núcleo", value: "Espuma de 14 cm" },
      { label: "Suavizante", value: "7 cm" },
      { label: "Casata superior", value: "5 cm" },
      { label: "Casata inferior", value: "2,5 cm" },
    ],
    image: linealImage.url,
    badge: "Pillow top",
  },
  {
    id: "pocket",
    name: "Pocket",
    eyebrow: "Descansa sin interrupciones",
    price: 1499000,
    description:
      "Resortes encapsulados que responden de forma independiente y reducen la transferencia de movimiento.",
    support: "Resortes encapsulados",
    comforts: ["Independencia de movimiento"],
    features: ["Resortes encapsulados", "Doble capa de confort", "Tapa de lujo"],
    specs: [
      { label: "Núcleo", value: "Resortes encapsulados independientes" },
      { label: "Confort", value: "Doble capa de espuma" },
      { label: "Base", value: "Espuma de alta densidad" },
      { label: "Acabado", value: "Tela Yakar y tapa de lujo" },
    ],
    image: pocketImage.url,
    badge: "7 años de garantía",
    warranty: "7 años de garantía",
  },
  {
    id: "zafiro",
    name: "Zafiro",
    eyebrow: "Confort de altura",
    price: 1299000,
    description:
      "Una construcción de varias capas con fuelle perimetral, triple acolchado y soporte de resortes.",
    support: "Resortes",
    comforts: ["Triple acolchado"],
    features: ["Triple acolchado", "Fuelle perimetral", "Tela Yacar"],
    specs: [
      { label: "Núcleo", value: "Resortes tipo parrilla" },
      { label: "Suavizante", value: "Capas de 3 cm y 4 cm" },
      { label: "Casata lateral", value: "2,5 cm" },
      { label: "Acabado", value: "Fuelle superior y perimetral" },
    ],
    image: zafiroImage.url,
    badge: "Triple acolchado",
  },
  {
    id: "europeo",
    name: "Europeo",
    eyebrow: "Elegancia en cada capa",
    price: 1099000,
    description:
      "Diseño de perfil europeo con acolchado de lujo, soporte de resortes y acabados en tono dorado.",
    support: "Resortes",
    comforts: ["Triple acolchado"],
    features: ["Diseño europeo", "Triple acolchado", "Tela Yacar"],
    specs: [
      { label: "Núcleo", value: "Resortes tipo parrilla" },
      { label: "Suavizante", value: "Capas de 3 cm y 4 cm" },
      { label: "Casata", value: "2,5 cm" },
      { label: "Acabado", value: "Tela recubierta en Yacar" },
    ],
    image: europeoImage.url,
    badge: "Diseño europeo",
  },
];

export interface CatalogFilters {
  query: string;
  supports: Support[];
  comforts: Comfort[];
  favoritesOnly: boolean;
  favorites: string[];
  maxPrice: number | null;
}

export type CatalogSort = "featured" | "name" | "price-asc" | "price-desc";

export const MAX_CATALOG_PRICE = 1500000;

export function formatCOP(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function filterProducts(items: Product[], filters: CatalogFilters) {
  const query = normalize(filters.query);

  return items.filter((product) => {
    const searchable = normalize(
      [product.name, product.eyebrow, product.description, ...product.features].join(" "),
    );
    const matchesQuery = !query || searchable.includes(query);
    const matchesSupport =
      filters.supports.length === 0 || filters.supports.includes(product.support);
    const matchesComfort =
      filters.comforts.length === 0 ||
      filters.comforts.some((comfort) => product.comforts.includes(comfort));
    const matchesFavorites = !filters.favoritesOnly || filters.favorites.includes(product.id);
    const matchesPrice = filters.maxPrice === null || product.price <= filters.maxPrice;

    return matchesQuery && matchesSupport && matchesComfort && matchesFavorites && matchesPrice;
  });
}

export function sortProducts(items: Product[], sort: CatalogSort) {
  if (sort === "name") {
    return [...items].sort((a, b) => a.name.localeCompare(b.name, "es"));
  }
  if (sort === "price-asc") {
    return [...items].sort((a, b) => a.price - b.price);
  }
  if (sort === "price-desc") {
    return [...items].sort((a, b) => b.price - a.price);
  }
  return items;
}
