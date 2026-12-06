import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageMetaFor } from "@/hooks/usePageMeta";
import ResortFooter from "@/components/ResortFooter";
import { PAGES } from "@/seo/site-data.mjs";

const Sitemap = () => {
  const { t } = useLanguage();
  usePageMetaFor("/sitemap");
  // Every indexable page, from the same registry as sitemap.xml, plus the inquiry form.
  const routes = [
    ...PAGES.filter((p) => p.path !== "/sitemap").map((p) => ({ path: p.path, label: p.breadcrumb ?? p.h1 })),
    { path: "/request", label: t("common_request") },
  ];
  return <div className="min-h-screen bg-background text-foreground">
    <header className="site-bar">
      <div className="site-bar-inner">
        <Link
          to="/"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span className="luxury-subheading text-[10px] tracking-[0.22em]">{t("common_back")}</span>
        </Link>
        <Link to="/" className="site-bar-logo">
          Antigua<span className="gold-text">Bella</span>
        </Link>
        <Link
          to="/request"
          className="luxury-subheading text-[10px] tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          {t("common_request")}
        </Link>
      </div>
    </header>

    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-12 md:py-24">
      <p className="luxury-subheading text-primary/60 mb-4">Navigate</p>
      <h1 className="luxury-heading text-3xl md:text-4xl text-foreground mb-6">
        Site <span className="italic">Map</span>
      </h1>
      <div
        className="my-8 h-px"
        style={{ background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.25), transparent)" }}
      />
      <ul className="space-y-3">
        {routes.map(({ path, label }) => (
          <li key={path}>
            <Link
              to={path}
              className="luxury-body text-muted-foreground/80 hover:text-primary text-[15px] transition-colors duration-300 flex items-center gap-2"
            >
              <span className="text-primary/50 text-[10px] tracking-widest">{path}</span>
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>

    <ResortFooter />
  </div>;
};

export default Sitemap;
