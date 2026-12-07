import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "../components/site/site-header";
import { Hero } from "../components/site/hero";
import { About } from "../components/site/about";
import { Menu } from "../components/site/menu";
import { Highlights } from "../components/site/highlights";
import { Reviews } from "../components/site/reviews";
import { Gallery } from "../components/site/gallery";
import { Contact } from "../components/site/contact";
import { SiteFooter } from "../components/site/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TiBurger | Hambúrguer artesanal de verdade" },
      { name: "description", content: "Descubra o sabor de um hambúrguer artesanal feito com ingredientes selecionados. Conheça o cardápio TiBurger e peça o seu." },
      { name: "theme-color", content: "#10100f" },
      { property: "og:title", content: "TiBurger | Hambúrguer artesanal de verdade" },
      { property: "og:description", content: "Sabor marcante, ingredientes selecionados e aquele hambúrguer que dá vontade de repetir." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <About />
      <Menu />
      <Highlights />
      <Reviews />
      <Gallery />
      <Contact />
      <SiteFooter />
    </main>
  );
}
