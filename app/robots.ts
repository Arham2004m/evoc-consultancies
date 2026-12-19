import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

// Needed by the static preview build.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: new URL('/sitemap.xml', site.url).href };
}
