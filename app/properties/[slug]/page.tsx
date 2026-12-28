import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PropertyDetail } from "@/components/property/PropertyDetail";
import { PROPERTIES, getPropertyBySlug } from "@/lib/data";

type PropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return { title: "Property not found" };
  }

  return {
    title: property.name,
    description: property.tagline,
    openGraph: {
      title: property.name,
      description: property.tagline,
      images: [{ url: property.image, alt: property.imageAlt }],
    },
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return <PropertyDetail property={property} />;
}
