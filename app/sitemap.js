import { GEO_CONFIG } from "@/lib/geo/config";
import { newsData } from "@/Data/news";
import { blogsData } from "@/Data/blogs";

export const dynamic = "force-static";

export default function sitemap() {

  const baseUrl = GEO_CONFIG.siteUrl.replace(/\/+$/, "");

  // =====================================================
  // STATIC WEBSITE PAGES
  // =====================================================

  const staticRoutes = [
    "/",
    "/about/",
    "/services/",
    "/services/Commercial_Solutions/",
    "/services/medical-affairs/",
    "/services/digital-innovation/",
    "/services/Strategy-Consulting/",
    "/cipher/",
    "/MLR-Catalyst/",
    "/our-work/",
    "/our-work/commercial-solutions/",
    "/our-work/medical-affairs/",
    "/our-work/digital-innovation/",
    "/our-work/strategy-and-consulting/",
    "/news/",
    "/contact/",
    "/life-at-medtrix/",
    "/privacy-policy/",
    "/terms-conditions/"
  ];

  // =====================================================
  // DYNAMIC NEWS PAGES
  // =====================================================

  const newsRoutes = newsData
    .filter((news) => news.pageTag)
    .map(
      (news) =>
        `/news/${encodeURIComponent(news.pageTag)}/`
    );

  // =====================================================
  // DYNAMIC BLOG PAGES
  // =====================================================

  const blogRoutes = blogsData
    .filter((blog) => blog.slug)
    .map(
      (blog) =>
        `/news/blog/${encodeURIComponent(blog.slug)}/`
    );

  // =====================================================
  // COMBINE ALL ROUTES AND REMOVE DUPLICATES
  // =====================================================

  const allRoutes = [
    ...new Set([
      ...staticRoutes,
      ...newsRoutes,
      ...blogRoutes
    ])
  ];

  // =====================================================
  // GENERATE SITEMAP
  // =====================================================

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`
  }));
}