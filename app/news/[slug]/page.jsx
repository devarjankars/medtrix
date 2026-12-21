import { notFound } from "next/navigation";

import { newsData } from "@/Data/news";

import NewsDetailClient from "./NewsDetailClient";

import JsonLd from "@/components/geo/JsonLd";

import {
  getArticleDescription,
  generateArticleSchema,
  generateArticleMetadata
} from "@/lib/geo/articleSchema";

// =====================================================
// GENERATE STATIC ARTICLE ROUTES
// =====================================================

export function generateStaticParams() {

  return newsData.map(news => ({

    slug: news.pageTag

  }));

}

// =====================================================
// PREPARE ARTICLE DATA
// =====================================================

function getNewsArticleData(news) {

  return {

    type: "Article",

    headline: news.title,

    path: `/news/${encodeURIComponent(news.pageTag)}/`,

    description: getArticleDescription(
      news.body,
      news.title
    ),

    image:
      news.images?.[0]?.desktop ||
      news.thumbnail,

    category: news.category

  };
}

// =====================================================
// GENERATE DYNAMIC METADATA
// =====================================================

export async function generateMetadata({ params }) {

  const { slug } = await params;

  const news = newsData.find(
    item => item.pageTag === slug
  );

  if (!news) {
    notFound();
  }

  const article = getNewsArticleData(news);

  return generateArticleMetadata(article);

}

// =====================================================
// NEWS DETAIL PAGE
// =====================================================

export default async function NewsDetailPage({ params }) {

  const { slug } = await params;

  const news = newsData.find(
    item => item.pageTag === slug
  );

  if (!news) {
    notFound();
  }

  const article = getNewsArticleData(news);

  const schema = generateArticleSchema(article);

  return (

    <>

      <JsonLd data={schema} />

      <NewsDetailClient news={news} />

    </>

  );
}