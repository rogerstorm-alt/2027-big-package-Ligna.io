import { useEffect } from 'react';

export type RoutePath = '/' | '/included' | '/launch' | '/monthly' | '/plans' | '/demo' | '/start';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_PATHS: readonly RoutePath[] = [
  '/',
  '/included',
  '/launch',
  '/monthly',
  '/plans',
  '/demo',
  '/start',
];

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    title: 'AI by Storm – Become First Choice Locally in 48 Hours',
    description:
      'Custom local business website, 14 automated lead systems, and 34 launch blog posts. $497 one-time setup, live in 48 hours. Plans from $297/mo (Level 1 $297, Level 2 $797, Level 3 $997).',
  },
  '/included': {
    title: 'What’s Included – 14 Core Systems | AI by Storm',
    description:
      'Explore all 14 systems built into every AI by Storm launch: website, lead forms, CRM, missed-call text-back, AI chat, booking, and Google reviews.',
  },
  '/launch': {
    title: '48-Hour Launch ($497 Setup) | AI by Storm',
    description:
      'See the 48-hour launch plan: custom website, real lead forms, 34 blog posts, 30 days of social posts, Engagement Pixel, and App Studio app.',
  },
  '/monthly': {
    title: 'Monthly Growth Deliverables | AI by Storm',
    description:
      'Google and Facebook ads managed, 30 blog posts, 30 social posts, 30 Google posts, 100 backlink outreaches, AI-answer fixes, and unlimited edits.',
  },
  '/plans': {
    title: 'Plans & Pricing – Pick the Level That Fits Your Shop | AI by Storm',
    description:
      'Compare AI by Storm plans: Level 1 ($297/mo), Level 2 ($797/mo, most popular), and Level 3 ($997/mo). Each starts with a $497 one-time setup.',
  },
  '/demo': {
    title: 'Live Interactive Demos | AI by Storm',
    description:
      'Test the missed-call text-back simulator, social post approval queue, Google review reply voice switcher, and plain-English monthly report format.',
  },
  '/start': {
    title: 'Start Your Build or Book a Call | AI by Storm',
    description:
      'Request your $497 48-hour local business build or book a 15-minute walkthrough directly with AI by Storm.',
  },
};

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/pricing') {
    return '/plans';
  }
  if (ROUTE_PATHS.includes(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return '/';
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSeo(route: RoutePath): void {
  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);

    const url = `${window.location.origin}${route === '/' ? '/' : route}`;
    setMetaTag('property', 'og:url', url);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
  }, [route]);
}
