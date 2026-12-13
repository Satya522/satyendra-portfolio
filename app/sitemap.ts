import type { MetadataRoute } from 'next';
import { CONFIG } from '../data/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: CONFIG.portfolioUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
