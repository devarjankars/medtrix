import { GEO_CONFIG } from "./config";

// =====================================================
// GENERATE DESCRIPTION FROM EXISTING CONTENT
// =====================================================

export function getArticleDescription(body, fallback = "") {

  const firstParagraph = Array.isArray(body)

    ? body.find(
        item => typeof item === "string" && item.trim()
      )

    : body;

  const text = String(firstParagraph || fallback)

    .replace(/<[^>]*>/g, " ")

    .replace(/\s+/g, " ")

    .trim();

  if (text.length <= 160) {
    return text;
  }

  return text
    .slice(0, 157)
    .replace(/\s+\S*$/, "")
    .trim() + "...";
}

// =====================================================
// GENERATE ARTICLE SCHEMA
// =====================================================

export function generateArticleSchema(article) {

  const url = new URL(
    article.path,
    GEO_CONFIG.siteUrl
  ).href;

  const schema = {

    "@context": "https://schema.org",

    "@type": article.type || "Article",

    "@id": `${url}#article`,

    headline: article.headline,

    description: article.description,

    url,

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url
    },

    isPartOf: {
      "@id": GEO_CONFIG.websiteId
    },

    publisher: {
      "@type": "Organization",
      "@id": GEO_CONFIG.organizationId,
      name: GEO_CONFIG.siteName,
      url: `${GEO_CONFIG.siteUrl}/`
    },

    inLanguage: "en"

  };

  if (article.image) {

    schema.image = [
      new URL(
        article.image,
        GEO_CONFIG.siteUrl
      ).href
    ];

  }

  if (article.category) {
    schema.articleSection = article.category;
  }

  if (article.datePublished) {
    schema.datePublished = article.datePublished;
  }

  if (article.dateModified) {
    schema.dateModified = article.dateModified;
  }

  if (article.author) {
    schema.author = article.author;
  }

  return schema;
}

// =====================================================
// GENERATE ARTICLE METADATA
// =====================================================

export function generateArticleMetadata(article) {

  const url = new URL(
    article.path,
    GEO_CONFIG.siteUrl
  ).href;

  const title = `${article.headline} | MedTrix`;

  const image = article.image

    ? new URL(
        article.image,
        GEO_CONFIG.siteUrl
      ).href

    : null;

  return {

    title,

    description: article.description,

    alternates: {
      canonical: url
    },

    openGraph: {

      title,

      description: article.description,

      url,

      siteName: "MedTrix",

      type: "article",

      ...(image ? {
        images: [image]
      } : {})

    },

    twitter: {

      card: "summary_large_image",

      title,

      description: article.description,

      ...(image ? {
        images: [image]
      } : {})

    }
  };
}