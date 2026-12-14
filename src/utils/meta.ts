import { useEffect } from 'react';

interface MetaOptions {
  title: string;
  description: string;
  path?: string;
}

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://manhargurukkalck.vercel.app')
  .trim()
  .replace(/\/$/, '');

export function useDocumentMeta({ title, description, path = '/' }: MetaOptions) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', 'name', 'description', description);
    updateMeta('meta[property="og:title"]', 'property', 'og:title', title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (SITE_URL) {
      const canonicalHref = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalHref);
      updateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    }
  }, [title, description, path]);
}
