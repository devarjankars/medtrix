import { newsData } from "@/Data/news";
import { blogsData } from "@/Data/blogs";

export const newsCollection = {

  name: "News & Updates",

  path: "/news/",

  description:
    "Explore MedTrix news, awards, events, company updates and healthcare communications blogs.",

  items: [

    ...[...newsData].reverse().map(news => ({

      type: "Article",

      name: news.title,

      path: `/news/${encodeURIComponent(news.pageTag)}/`

    })),

    ...blogsData.map(blog => ({

      type: "BlogPosting",

      name: blog.title,

      path: `/news/blog/${encodeURIComponent(blog.slug)}/`

    }))

  ]
};