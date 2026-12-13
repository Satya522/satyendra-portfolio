import type { MetadataRoute } from 'next';
import { CONFIG } from '../data/portfolio';

export default function robots(): MetadataRoute.Robots {
  const base = CONFIG.portfolioUrl.replace(/\/$/, '');
  return { rules: { userAgent: '*', allow: '/' }, sitemap: base + '/sitemap.xml' };
}
