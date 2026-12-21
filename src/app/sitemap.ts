import type { MetadataRoute } from "next";
import { states } from "@/data/states";
import { faqs } from "@/data/faqs";
import { posts } from "@/data/posts";
import { seniorAges } from "@/data/seniorAges";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.applyforlife.com";
  const now = new Date();

  const staticPages = [
    "",
    "/term-life",
    "/permanent-life",
    "/business-life-insurance",
    "/key-man-insurance",
    "/disability",
    "/long-term-care",
    "/annuities",
    "/get-a-quote",
    "/no-exam-life-insurance",
    "/ethos-life-insurance-review",
    "/selectquote-life-insurance-review",
    "/mortgage-protection-insurance",
    "/life-insurance",
    "/travel-insurance",
    "/life-insurance/rates-by-age",
    "/life-insurance/coverage-amounts",
    "/life-insurance/how-much-do-i-need",
    "/life-insurance-for-seniors",
    "/insurance-planner",
    "/blog",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/faqs",
    "/danielagency",
  ];

  const pages = staticPages.map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const statePages = states.map((s) => ({
    url: `${base}/life-insurance/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const faqPages = faqs.map((f) => ({
    url: `${base}/faqs/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const postPages = posts.filter((p) => !p.hidden).map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const seniorPages = seniorAges.map((s) => ({
    url: `${base}/life-insurance-for-seniors/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...pages, ...statePages, ...faqPages, ...postPages, ...seniorPages];
}
