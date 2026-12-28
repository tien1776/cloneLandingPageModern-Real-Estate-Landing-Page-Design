import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { InsightArticle } from "@/components/insights/InsightArticle";
import { INSIGHTS, getInsightBySlug } from "@/lib/data";

type InsightPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return INSIGHTS.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
}: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    return { title: "Article not found" };
  }

  return {
    title: insight.title,
    description: insight.excerpt,
    openGraph: {
      type: "article",
      title: insight.title,
      description: insight.excerpt,
      publishedTime: insight.date,
      images: [{ url: insight.image, alt: insight.imageAlt }],
    },
  };
}

export default async function InsightPage({ params }: InsightPageProps) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    notFound();
  }

  return <InsightArticle insight={insight} />;
}
