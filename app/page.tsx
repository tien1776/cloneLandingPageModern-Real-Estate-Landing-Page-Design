import { About } from "@/components/sections/About";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { Hero } from "@/components/sections/Hero";
import { Insights } from "@/components/sections/Insights";
import { PropertyCategories } from "@/components/sections/PropertyCategories";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import {
  parseLocation,
  parsePriceBand,
  parsePropertyType,
  parseStatus,
} from "@/lib/filters";
import type { SearchFilters } from "@/lib/types";

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;

  const filters: SearchFilters = {
    location: parseLocation(firstParam(params.location)) || undefined,
    type: parsePropertyType(firstParam(params.type)) || undefined,
    price: parsePriceBand(firstParam(params.price)) || undefined,
    status: parseStatus(firstParam(params.status)) || undefined,
  };

  return (
    <>
      <Hero filters={filters} />
      <PropertyCategories />
      <FeaturedProperties filters={filters} />
      <About />
      <Services />
      <Testimonials />
      <Insights />
    </>
  );
}
