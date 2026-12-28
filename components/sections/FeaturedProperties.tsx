"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SearchX, X } from "lucide-react";
import { useRouter } from "next/navigation";

import { PropertyCard } from "@/components/ui/PropertyCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PRICE_BANDS,
  PROPERTIES,
  PROPERTY_STATUSES,
} from "@/lib/data";
import { filterProperties } from "@/lib/filters";
import { EASE } from "@/lib/motion";
import { buildPropertiesHref } from "@/lib/navigation";
import type { PropertyStatus, SearchFilters } from "@/lib/types";

type FeaturedPropertiesProps = {
  filters: SearchFilters;
};

function statusLabel(status: "All" | PropertyStatus): string {
  return status === "All" ? "All Homes" : status;
}

export function FeaturedProperties({ filters }: FeaturedPropertiesProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const filteredProperties = filterProperties(PROPERTIES, filters);
  const activeStatus: "All" | PropertyStatus = filters.status ?? "All";
  const priceLabel = PRICE_BANDS.find(
    (band) => band.value === filters.price,
  )?.label;
  const activeFilterLabels = [
    filters.location,
    filters.type,
    priceLabel,
    filters.status,
  ].filter((label): label is string => Boolean(label));
  const hasFilters = activeFilterLabels.length > 0;
  const gridKey =
    [
      filters.location ?? "all",
      filters.type ?? "all",
      filters.price ?? "all",
      filters.status ?? "all",
    ].join("|") ?? "all";

  const changeStatus = (status: "All" | PropertyStatus) => {
    router.replace(
      buildPropertiesHref({
        ...filters,
        status: status === "All" ? undefined : status,
      }),
      { scroll: false },
    );
  };

  const clearFilters = () => {
    router.replace(buildPropertiesHref(), { scroll: false });
  };

  return (
    <section id="properties" className="section-pad scroll-mt-20 bg-paper">
      <div className="container-livly">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Featured homes"
              title={
                <>
                  Handpicked Homes <span className="text-copy">for You</span>
                </>
              }
              description="A considered collection of places to live now — each one visited, verified and chosen by our local advisors."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div
              role="group"
              aria-label="Filter properties by status"
              className="flex flex-wrap gap-2"
            >
              {(["All", ...PROPERTY_STATUSES] as const).map((status) => {
                const isActive = activeStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => changeStatus(status)}
                    className={`inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-white/70 text-copy hover:border-brand-pale hover:text-ink"
                    }`}
                  >
                    {statusLabel(status)}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-sm text-copy">
              {hasFilters ? (
                <>
                  Showing{" "}
                  <span className="font-semibold text-ink">
                    {filteredProperties.length}
                  </span>{" "}
                  of {PROPERTIES.length} residences
                </>
              ) : (
                <>
                  Showing all{" "}
                  <span className="font-semibold text-ink">
                    {PROPERTIES.length}
                  </span>{" "}
                  curated residences
                </>
              )}
            </p>
            {hasFilters ? (
              <p className="text-sm text-copy/80">
                · {activeFilterLabels.join(" · ")}
              </p>
            ) : null}
          </div>

          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-brand transition-colors duration-300 hover:text-ink"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
              Clear filters
            </button>
          ) : null}
        </div>

        <motion.div
          key={gridKey}
          initial={
            reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0.2 : 0.45,
            ease: EASE,
          }}
          className="mt-8"
        >
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-[#D8D2CC] bg-white/60 px-6 py-16 text-center sm:py-20">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand shadow-[0_16px_36px_-24px_rgba(24,16,12,0.4)]">
                <SearchX aria-hidden="true" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                No homes match that search yet.
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-7 text-copy">
                Try opening up your location or price range — or tell us what
                you are looking for and we will search off-market for you.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand"
                >
                  View all residences
                </button>
                <a
                  href="#contact"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-brand-pale hover:text-brand"
                >
                  Ask an advisor
                </a>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
