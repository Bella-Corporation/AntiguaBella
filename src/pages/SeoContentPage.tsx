import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageMetaFor } from "@/hooks/usePageMeta";
import ResortFooter from "@/components/ResortFooter";
import NotFound from "@/pages/NotFound";
import { getPage } from "@/seo/site-data.mjs";

/**
 * Renders an informational page (both villas, group stays, weddings, area guide, getting
 * here, FAQ) entirely from src/seo/site-data.mjs, so the React page and the pre-rendered
 * HTML that search engines read always say the same thing.
 */
const SeoContentPage = () => {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const page = getPage(path);
  const { t } = useLanguage();
  usePageMetaFor(path);

  if (!page || page.render !== "content") return <NotFound />;

  const [primary, ...secondary] = page.links;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="site-bar">
        <div className="site-bar-inner">
          <Link
            to="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
            <span className="luxury-subheading text-[10px] tracking-[0.22em]">{t("common_back")}</span>
          </Link>
          <Link to="/" className="site-bar-logo" aria-label="AntiguaBella home">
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
        {page.breadcrumbParent && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground/60">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={page.breadcrumbParent.path} className="hover:text-primary transition-colors">
                  {page.breadcrumbParent.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-muted-foreground">{page.breadcrumb}</li>
            </ol>
          </nav>
        )}
        {page.eyebrow && <p className="luxury-subheading text-primary/60 mb-4">{page.eyebrow}</p>}
        <h1 className="luxury-heading text-3xl md:text-4xl text-foreground mb-6 leading-[1.15]">{page.h1}</h1>
        <div
          className="my-8 h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.25), transparent)" }}
        />

        {page.ogImage && (
          <img
            src={page.ogImage}
            alt={page.ogImageAlt ?? ""}
            className="mb-10 aspect-[16/9] w-full rounded-sm object-cover"
            decoding="async"
          />
        )}

        {page.sections?.map((section, i) => (
          <section key={section.heading ?? i} className="mb-10">
            {section.heading && (
              <h2 className="luxury-heading text-xl md:text-2xl text-foreground mb-4">{section.heading}</h2>
            )}
            {section.paragraphs?.map((p) => (
              <p key={p} className="luxury-body text-muted-foreground/80 text-[15px] leading-[1.75] mb-4">
                {p}
              </p>
            ))}
            {section.list && (
              <ul className="space-y-2 pl-5 list-disc marker:text-primary/50">
                {section.list.map((item) => (
                  <li key={item} className="luxury-body text-muted-foreground/80 text-[15px] leading-[1.7]">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {page.faq && (
          <section className="mb-10 divide-y divide-border/20 border-y border-border/20">
            {page.faq.map(({ q, a }) => (
              <details key={q} className="group py-4">
                <summary className="cursor-pointer list-none luxury-heading text-lg text-foreground flex justify-between gap-4">
                  <h2 className="text-lg font-normal">{q}</h2>
                  <span aria-hidden="true" className="text-primary/60 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="luxury-body text-muted-foreground/80 text-[15px] leading-[1.75] mt-3">{a}</p>
              </details>
            ))}
          </section>
        )}

        {primary && (
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <Link to={primary.href} className="luxury-btn-bold inline-block text-center">
              {primary.label}
            </Link>
            {secondary.length > 0 && (
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {secondary.map((l) => (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground/70 hover:text-primary transition-colors duration-300"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </main>

      <ResortFooter />
    </div>
  );
};

export default SeoContentPage;
