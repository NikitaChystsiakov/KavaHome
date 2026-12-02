import { collections } from "@/lib/collections";
import type { Product } from "@/lib/catalog";
import { TopBar } from "./TopBar";
import { Wheel } from "./Wheel";
import { Catalog } from "./Catalog";
import { PresentationScroll } from "./PresentationScroll";
import { Hero, Gifts, Hotels, Footer } from "./Sections";
import { Trust } from "./Partners";
import { NewYearTowels } from "./NewYearTowels";

// Главная: первый экран → новогодние полотенца → веер открыток-коллекций →
// каталог по схеме Zara Home → «Подарить» (сертификат) → нам доверяют (отели, сети и маркетплейсы одним экраном)
// → вход «для бизнеса» → подвал. Эскизы других вариантов (/v/*) удалены 2026-11-15, они есть в истории git.
// products: товары из WooCommerce (app/page.tsx)
export function HomePage({ products }: { products: Product[] }) {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <NewYearTowels />
        <section id="kollekcii" aria-labelledby="kollekcii-title" data-screen>
          <h2 id="kollekcii-title" className="visually-hidden">
            Коллекции полотенец
          </h2>
          <Wheel items={collections} mode="flow" products={products} />
        </section>
        <Catalog collections={collections} products={products} />
        <Gifts />
        <Trust />
        <Hotels />
      </main>
      <Footer />
      <PresentationScroll />
    </>
  );
}
