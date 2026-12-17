import type { LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";
import About from "~/components/About";
import Carousel from "~/components/Carousel";
import Hero from "~/components/Hero";
import Location from "~/components/Location";
import Menu, { Language, PriceMode } from "~/components/Menu";
import Nav from "~/components/Nav";
import OpeningHours from "~/components/OpeningHours";
import { getMenuCategories } from "~/data/sheets.server";

export async function loader({ request }: LoaderFunctionArgs): Promise<{
  categories: Awaited<ReturnType<typeof getMenuCategories>>;
  defaultCategoryId: string;
  defaultLanguage: Language;
  defaultPriceMode: PriceMode;
  shouldScrollToMenu: boolean;
}> {
  const categories = await getMenuCategories();
  const searchParams = new URL(request.url).searchParams;
  const lang = searchParams.get("lang");
  const priceMode = searchParams.get("priceMode");
  return {
    categories,
    defaultCategoryId: categories[0]?.id ?? "",
    defaultLanguage: lang === "en" ? "en" : "sv",
    defaultPriceMode: priceMode === "alaCarte" ? "alaCarte" : "takeaway",
    shouldScrollToMenu: lang !== null || priceMode !== null,
  };
}

export default function Index() {
  const { categories, defaultCategoryId, defaultLanguage, defaultPriceMode, shouldScrollToMenu } =
    useLoaderData<typeof loader>();

  return (
    <>
      <Nav />
      <Hero />
      <div style={{ display: "flex", justifyContent: "center", margin: "2rem 0" }}>
        <img src="/public/julstängt-26.png" alt="Semester" width={600} />
      </div>
      <Carousel />
      <main>
        <Menu
          categories={categories}
          defaultCategoryId={defaultCategoryId}
          defaultLanguage={defaultLanguage}
          defaultPriceMode={defaultPriceMode}
          shouldScrollToMenu={shouldScrollToMenu}
        />
        <About />
        <OpeningHours />
        <Location />
      </main>
      <footer className="site-footer">
        <a href="/" className="nav-logo">
          <span className="nav-logo-cn">南京故店</span>
          <span className="nav-logo-en">Restaurang Nanking</span>
        </a>
        <nav className="footer-links" aria-label="Sidfot">
          <a href="#meny" className="footer-link">
            Meny
          </a>
          <a href="#om-oss" className="footer-link">
            Om oss
          </a>
          <a href="#oppettider" className="footer-link">
            Öppettider
          </a>
          <a href="#hitta-hit" className="footer-link">
            Hitta hit
          </a>
          <a href="tel:+4631230391" className="footer-link">
            031-23 03 91
          </a>
        </nav>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Restaurang Nanking &mdash; Lantmätaregatan 12, Göteborg
        </p>
      </footer>
    </>
  );
}
