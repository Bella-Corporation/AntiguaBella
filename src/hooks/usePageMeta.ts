import { useEffect } from "react";
import { SITE_URL, getPage, PAGES } from "@/seo/site-data.mjs";

const HOME = PAGES[0];
const DEFAULT_TITLE = HOME.title;
const DEFAULT_DESCRIPTION = HOME.description;

interface PageMetaOptions {
  title: string;
  description: string;
  /** Path for the canonical URL, e.g. "/stays". Omit for pages that should not declare one. */
  canonicalPath?: string;
  /** true for client-only pages (inquiry form, account, 404) that search engines should not index. */
  noindex?: boolean;
}

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Keeps <head> in step with client-side navigation. The first load of every public page is
 * already correct because it is pre-rendered at build time (scripts/seo/prerender.mjs) from
 * the same data in src/seo/site-data.mjs.
 */
export function usePageMeta({ title, description, canonicalPath, noindex = false }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
    );

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalPath !== undefined && !noindex) {
      const href = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = href;
      setMeta('meta[property="og:url"]', "property", "og:url", href);
    } else {
      link?.remove();
    }

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('meta[name="description"]', "name", "description", DEFAULT_DESCRIPTION);
    };
  }, [title, description, canonicalPath, noindex]);
}

/** Meta for a page registered in src/seo/site-data.mjs. */
export function usePageMetaFor(path: string): void {
  const page = getPage(path);
  usePageMeta({
    title: page?.title ?? DEFAULT_TITLE,
    description: page?.description ?? DEFAULT_DESCRIPTION,
    canonicalPath: page ? page.path : undefined,
    noindex: !page,
  });
}
