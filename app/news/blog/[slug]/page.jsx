import { notFound } from "next/navigation";

import { blogsData } from "@/Data/blogs";

import BlogDetailClient from "./BlogDetailClient";

import JsonLd from "@/components/geo/JsonLd";

import {
  getArticleDescription,
  generateArticleSchema,
  generateArticleMetadata
} from "@/lib/geo/articleSchema";

// =====================================================
// GENERATE STATIC BLOG ROUTES
// =====================================================

export function generateStaticParams() {

  return blogsData.map(blog => ({

    slug: blog.slug

  }));

}

// =====================================================
// PREPARE BLOG DATA
// =====================================================

function getBlogArticleData(blog) {

  return {

    type: "BlogPosting",

    headline: blog.title,

    path: `/news/blog/${encodeURIComponent(blog.slug)}/`,

    description: getArticleDescription(
      blog.body,
      blog.title
    ),

    image:
      blog.featuredImage ||
      blog.featuredImageMobi ||
      blog.videosrcThb,

    category: blog.category?.trim()

  };
}

// =====================================================
// GENERATE DYNAMIC METADATA
// =====================================================

export async function generateMetadata({ params }) {

  const { slug } = await params;

  const blog = blogsData.find(
    item => item.slug === slug
  );

  if (!blog) {
    notFound();
  }

  const article = getBlogArticleData(blog);

  return generateArticleMetadata(article);

}

// =====================================================
// BLOG DETAIL PAGE
// =====================================================

export default async function BlogDetailPage({ params }) {

  const { slug } = await params;

  const blog = blogsData.find(
    item => item.slug === slug
  );

  if (!blog) {
    notFound();
  }

  const article = getBlogArticleData(blog);

  const schema = generateArticleSchema(article);

  return (

    <>

      <JsonLd data={schema} />

      <BlogDetailClient blog={blog} />

    </>

  );
}