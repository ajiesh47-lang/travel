/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Destination {
  id: string;
  name: string;
  region: 'Europe' | 'Asia' | 'North America' | 'South America' | 'Africa' | 'Australia' | 'Middle East';
  description: string;
  image: string;
  highlights: string[];
  price: string;
  duration: string;
  travelType: 'Luxury' | 'Family' | 'Adventure' | 'Honeymoon' | 'Business';
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  status: 'Draft' | 'Published';
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string; // Dynamic Lucide icon key
  description: string;
  ctaText: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  destination: string;
  message: string;
  date: string;
  status: 'Pending' | 'Reviewed';
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  fontSansTheme: 'Inter' | 'Roboto' | 'Poppins';
  fontDisplayTheme: 'Space Grotesk' | 'Playfair Display' | 'Outfit';
  buttonStyle: 'rounded-none' | 'rounded-sm' | 'rounded-md' | 'rounded-lg' | 'rounded-full';
  colorMode: 'light' | 'dark';
  logoText: string;
  logoUrl?: string;
}

export interface SeoConfig {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  robotsTxt: string;
  sitemapXml: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Achievement {
  id: string;
  label: string;
  value: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
}

export interface HomepageSection {
  heroTitle: string;
  heroSubheadline: string;
  heroBgImage: string;
  whyChooseUsTitle: string;
  whyChooseUsDesc: string;
  ctaTitle: string;
  ctaButtonText: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  album: string; // e.g. "destinations", "blog", "branding"
  type: 'image' | 'video';
}

export interface WebsiteData {
  destinations: Destination[];
  blogPosts: BlogPost[];
  services: ServiceItem[];
  team: TeamMember[];
  achievements: Achievement[];
  testimonials: Testimonial[];
  homepage: HomepageSection;
  inquiries: Inquiry[];
  theme: ThemeConfig;
  seo: SeoConfig;
}
