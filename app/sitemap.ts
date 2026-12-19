import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

// Needed by the static preview build.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }];
}
