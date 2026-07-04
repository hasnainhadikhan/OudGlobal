import { useEffect } from 'react';

const SITE = 'OudGlobal';
const DEFAULT_DESC =
  'Shop premium Arabian oud perfume in Pakistan at OudGlobal — white oud, black oud, royal oud, amber oud & oud attar at the best oud perfume price in Pakistan.';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

interface SEOOptions {
  /** Page-specific title; the site name is appended automatically. */
  title: string;
  /** Meta description (keep ~150–160 chars, keyword-rich). */
  description?: string;
  /** Comma-separated keywords for this page. */
  keywords?: string;
}

/**
 * Lightweight, dependency-free per-page SEO. Updates the document title,
 * meta description/keywords and Open Graph tags on mount and on route change.
 */
export function useSEO({ title, description = DEFAULT_DESC, keywords }: SEOOptions) {
  useEffect(() => {
    const fullTitle = title.includes(SITE) ? title : `${title} | ${SITE}`;
    document.title = fullTitle;

    setMeta('name', 'description', description);
    if (keywords) setMeta('name', 'keywords', keywords);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
  }, [title, description, keywords]);
}
