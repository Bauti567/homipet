import { describe, expect, it } from "vitest";
import { productWhatsappLink, whatsappLink } from "@/data/contact";
import { filterProducts, products, sortProducts, type CatalogFilters } from "@/data/products";

const baseFilters: CatalogFilters = {
  query: "",
  supports: [],
  comforts: [],
  favoritesOnly: false,
  favorites: [],
  maxPrice: null,
};

describe("Catálogo HOMIPET", () => {
  it("filtra los cinco modelos por soporte de espuma", () => {
    const result = filterProducts(products, { ...baseFilters, supports: ["Espuma"] });
    expect(result.map((product) => product.id)).toEqual(["lineal-pillow-top"]);
  });

  it("combina soporte de resortes y triple acolchado", () => {
    const result = filterProducts(products, {
      ...baseFilters,
      supports: ["Resortes"],
      comforts: ["Triple acolchado"],
    });
    expect(result.map((product) => product.id)).toEqual(["zafiro", "europeo"]);
  });

  it("busca por una característica sin distinguir mayúsculas", () => {
    const result = filterProducts(products, { ...baseFilters, query: "DOBLE CARA" });
    expect(result.map((product) => product.id)).toEqual(["super-w"]);
  });

  it("muestra únicamente los modelos guardados", () => {
    const result = filterProducts(products, {
      ...baseFilters,
      favoritesOnly: true,
      favorites: ["pocket", "zafiro"],
    });
    expect(result.map((product) => product.id)).toEqual(["pocket", "zafiro"]);
  });

  it("aplica el precio máximo en pesos colombianos", () => {
    const result = filterProducts(products, { ...baseFilters, maxPrice: 1100000 });
    expect(result.map((product) => product.id)).toEqual(["super-w", "europeo"]);
  });

  it("ordena alfabéticamente sin alterar el catálogo original", () => {
    const result = sortProducts(products, "name");
    expect(result[0]?.name).toBe("Europeo");
    expect(products[0]?.name).toBe("Súper W");
  });

  it("ordena por precio ascendente", () => {
    const result = sortProducts(products, "price-asc");
    expect(result.map((product) => product.price)).toEqual([
      899000, 1099000, 1199000, 1299000, 1499000,
    ]);
  });

  it("abre el chat de WhatsApp con el mensaje del modelo concreto", () => {
    expect(productWhatsappLink("Súper W")).toBe(
      "https://wa.me/573204587120?text=Hola%20HOMIPET%2C%20quiero%20consultar%20el%20precio%20real%20y%20las%20medidas%20del%20colch%C3%B3n%20S%C3%BAper%20W.",
    );
  });

  it("codifica el mensaje dentro del enlace del número", () => {
    expect(whatsappLink("Hola HOMIPET")).toBe("https://wa.me/573204587120?text=Hola%20HOMIPET");
  });
});
