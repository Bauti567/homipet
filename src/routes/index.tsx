import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  ChevronDown,
  Layers3,
  MoonStar,
  PawPrint,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import heroImage from "@/assets/zafiro-producto.jpg.asset.json";
import { BrandLogo } from "@/components/brand-logo";
import { Catalog } from "@/components/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HOMIPET | Colchones para un descanso superior" },
      {
        name: "description",
        content:
          "Descubre la colección de colchones HOMIPET: Súper W, Lineal Pillow Top, Pocket, Zafiro y Europeo. Compara soporte, confort y acabados.",
      },
      { property: "og:title", content: "HOMIPET | Dormir bien, cambia tu vida" },
      {
        property: "og:description",
        content: "Cinco formas de descansar, una misma idea: hacer especial tu hogar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const faqs = [
  {
    question: "¿Qué aporta un colchón de resortes encapsulados?",
    answer:
      "Cada resorte responde de manera independiente. El modelo Pocket utiliza esta tecnología para ofrecer independencia de movimiento, útil cuando dos personas comparten la cama.",
  },
  {
    question: "¿Qué significa que un colchón sea de doble cara?",
    answer:
      "El modelo Súper W incorpora capas de confort y tapa de tela Yacar en ambos lados, por lo que puedes girarlo y utilizar cualquiera de sus dos caras.",
  },
  {
    question: "¿Cómo elijo entre espuma y resortes?",
    answer:
      "La espuma del Lineal Pillow Top ofrece una sensación envolvente y uniforme. Los modelos con resortes combinan ese soporte con distintas capas de suavizante. La mejor elección depende de la sensación que prefieras al descansar.",
  },
  {
    question: "¿Dónde puedo consultar medidas y disponibilidad?",
    answer:
      "Las medidas y la disponibilidad están a consultar. Los precios visibles son montos de prueba en pesos colombianos. Guarda tus modelos favoritos para tener clara tu selección antes de solicitar información.",
  },
];

function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="bg-gold px-5 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-night">
        Dormir bien, cambia tu vida
      </div>
      <header className="absolute inset-x-0 top-9 z-30 bg-night text-on-night">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#inicio" aria-label="HOMIPET, volver al inicio">
            <BrandLogo className="h-16 w-36 rounded-none" />
          </a>
          <nav className="hidden items-center gap-8 text-xs font-semibold md:flex" aria-label="Navegación principal">
            <a className="transition hover:text-gold" href="#catalogo">
              Colchones
            </a>
            <a className="transition hover:text-gold" href="#guia">
              Guía de descanso
            </a>
            <a className="transition hover:text-gold" href="#preguntas">
              Preguntas
            </a>
          </nav>
          <a
            href="#catalogo"
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2.5 text-xs font-bold text-gold transition hover:bg-gold hover:text-night sm:px-5"
          >
            Ver colección
            <ArrowRight className="size-4" />
          </a>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden bg-night pb-16 pt-40 text-on-night sm:pb-24">
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12">
          <div className="max-w-xl animate-fade-up">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <PawPrint className="size-5" />
              Home · Pets · Living
            </div>
            <h1 className="mt-7 font-display text-6xl leading-[0.9] tracking-[-0.035em] text-on-night sm:text-7xl lg:text-[5.6rem]">
              El descanso que tu <em className="font-medium text-gold">hogar</em> merece.
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-on-night-muted sm:text-lg sm:leading-8">
              Colchones diseñados para rodearte de confort. Cinco modelos, distintas sensaciones y un mismo cuidado por cada detalle.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-3 rounded-full bg-gold px-6 py-4 text-sm font-bold text-night transition hover:bg-gold-light"
              >
                Encontrar mi colchón
                <ArrowDown className="size-4" />
              </a>
              <a href="#guia" className="px-2 py-3 text-sm font-semibold text-on-night underline decoration-gold/60 underline-offset-8 transition hover:text-gold">
                ¿Cómo elegir?
              </a>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-5 border-t border-on-night/15 pt-6">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-on-night-muted">Colección</dt>
                <dd className="mt-2 font-display text-2xl text-on-night">5 modelos</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-on-night-muted">Tecnología</dt>
                <dd className="mt-2 font-display text-2xl text-on-night">Resortes y espuma</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-on-night-muted">Esencia</dt>
                <dd className="mt-2 font-display text-2xl text-on-night">Confort HOMIPET</dd>
              </div>
            </dl>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="absolute -inset-4 rounded-[2rem] border border-gold/20" />
            <div className="relative overflow-hidden rounded-[1.6rem] bg-night-soft shadow-hero">
              <img
                src={heroImage.url}
                alt="Colchón Zafiro de HOMIPET en un dormitorio elegante"
                className="aspect-[4/3] h-full w-full object-cover lg:aspect-[5/4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">Diseño destacado</p>
                  <p className="mt-1 font-display text-4xl text-on-night sm:text-5xl">Zafiro</p>
                </div>
                <span className="hidden rounded-full border border-on-night/30 bg-night/60 px-4 py-2 text-xs text-on-night backdrop-blur sm:block">
                  Triple acolchado
                </span>
              </div>
            </div>
            <div className="absolute -right-3 -top-7 hidden items-center gap-3 rounded-xl border border-gold/30 bg-card p-4 text-foreground shadow-card sm:flex lg:-right-7">
              <span className="grid size-10 place-items-center rounded-full bg-gold-soft text-gold-dark">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold">Confort y elegancia</p>
                <p className="mt-1 text-[11px] text-muted-foreground">en cada descanso</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-gold-soft">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-12">
          {[
            { icon: Layers3, title: "Capas con propósito", text: "Materiales pensados para cada sensación." },
            { icon: BedDouble, title: "Diseño para tu hogar", text: "Acabados cuidados por dentro y por fuera." },
            { icon: MoonStar, title: "Descanso a tu manera", text: "Opciones de espuma y distintos resortes." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4 sm:justify-center">
              <Icon className="size-6 shrink-0 text-gold-dark" />
              <div>
                <h2 className="text-sm font-bold text-foreground">{title}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Catalog />

      <section id="guia" className="scroll-mt-20 bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="section-kicker">Guía de descanso</p>
              <h2 className="section-title mt-3">Todo empieza por cómo quieres sentirte.</h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground">
                No hay una única forma de dormir bien. Conoce las tres tecnologías de soporte de la colección y descubre cuál se acerca más a lo que buscas.
              </p>
              <a
                href="#catalogo"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-foreground underline decoration-gold decoration-2 underline-offset-8"
              >
                Comparar los cinco modelos
                <ArrowRight className="size-4" />
              </a>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  icon: Layers3,
                  number: "01",
                  title: "Resortes",
                  text: "Un soporte clásico combinado con capas de confort. Está presente en Súper W, Zafiro y Europeo.",
                },
                {
                  icon: BedDouble,
                  number: "02",
                  title: "Espuma",
                  text: "Una sensación uniforme y envolvente. Lineal Pillow Top suma un núcleo de espuma de 14 cm.",
                },
                {
                  icon: ShieldCheck,
                  number: "03",
                  title: "Encapsulados",
                  text: "Cada resorte trabaja por separado. Pocket está diseñado para brindar independencia de movimiento.",
                },
              ].map(({ icon: Icon, number, title, text }) => (
                <article key={title} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-full bg-night text-gold">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-2xl text-gold-dark">{number}</span>
                  </div>
                  <h3 className="mt-8 font-display text-3xl text-foreground">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night py-20 text-on-night sm:py-28">
        <div className="hero-glow pointer-events-none absolute inset-0 rotate-180" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 text-center">
          <PawPrint className="size-10 text-gold" />
          <p className="mt-8 font-display text-5xl leading-[1.02] sm:text-7xl">
            “Todo lo que hace <em className="text-gold">especial</em> tu hogar.”
          </p>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.28em] text-on-night-muted">HOMIPET · Home · Pets · Living</p>
        </div>
      </section>

      <section id="preguntas" className="scroll-mt-20 bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="section-kicker">Antes de elegir</p>
            <h2 className="section-title mt-3">Preguntas para dormir tranquilo.</h2>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Una guía breve para entender los detalles que encontrarás en las fichas de producto.
            </p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group py-1" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-base font-bold text-foreground [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown className="size-5 shrink-0 text-gold-dark transition group-open:rotate-180" />
                </summary>
                <p className="max-w-2xl pb-6 pr-8 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-night pb-8 pt-14 text-on-night">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 border-b border-on-night/15 pb-12 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
            <div>
              <BrandLogo className="h-20 w-44 rounded-none" />
              <p className="mt-4 max-w-sm text-sm leading-6 text-on-night-muted">
                Colchones con confort y elegancia para hacer especial cada rincón de tu hogar.
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Explora</h2>
              <div className="mt-5 flex flex-col items-start gap-3 text-sm text-on-night-muted">
                <a className="hover:text-gold" href="#catalogo">La colección</a>
                <a className="hover:text-gold" href="#guia">Guía de descanso</a>
                <a className="hover:text-gold" href="#preguntas">Preguntas frecuentes</a>
              </div>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Tu selección</h2>
              <p className="mt-5 text-sm leading-6 text-on-night-muted">
                Guarda tus modelos favoritos en el catálogo. Precios de prueba en pesos colombianos; medidas y disponibilidad a consultar.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-7 text-[11px] text-on-night-muted sm:flex-row">
            <p>© 2026 HOMIPET. Todos los derechos reservados.</p>
            <p>Home · Pets · Living</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
