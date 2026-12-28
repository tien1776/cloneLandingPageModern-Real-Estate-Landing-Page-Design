"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Bath, BedDouble, MapPin, Ruler } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { formatPropertyPrice } from "@/lib/data";
import { EASE } from "@/lib/motion";
import type { Property } from "@/lib/types";

const STATUS_DOT: Record<Property["status"], string> = {
  "For Sale": "bg-brand",
  "For Rent": "bg-brand-soft",
  "New Listing": "bg-accent",
};

function formatBaths(baths: number): string {
  return Number.isInteger(baths) ? String(baths) : baths.toFixed(1);
}

export function PropertyCard({ property }: { property: Property }) {
  const reduceMotion = useReducedMotion();
  const propertyHref = `/properties/${property.slug}`;

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line/90 bg-white shadow-[0_1px_0_rgba(24,16,12,0.03)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-32px_rgba(24,16,12,0.3)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E4E0]">
        <Link
          href={propertyHref}
          aria-label={`View details for ${property.name}`}
          className="absolute inset-0 block"
        >
          <Image
            src={property.image}
            alt={property.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-livly group-hover:scale-[1.05]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-70"
          />
        </Link>

        <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm backdrop-blur-md">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[property.status]}`}
          />
          {property.status}
        </span>

        <FavoriteButton
          propertyId={property.id}
          propertyName={property.name}
          className="absolute right-4 top-4 z-10"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-display text-xl font-bold leading-none tracking-[-0.025em] text-ink">
          {formatPropertyPrice(property)}
        </p>

        <h3 className="mt-3 font-display text-[1.35rem] font-bold leading-tight tracking-[-0.025em] text-ink">
          <Link
            href={propertyHref}
            className="transition-colors duration-300 hover:text-brand"
          >
            {property.name}
          </Link>
        </h3>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-copy">
          <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-copy/60" />
          {property.location}
        </p>

        <div className="mt-auto pt-6">
          <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-4 text-sm text-copy">
            <div className="flex items-center gap-1.5">
              <BedDouble aria-hidden="true" className="h-4 w-4 text-copy/60" />
              <dt className="sr-only">Bedrooms</dt>
              <dd>
                <span className="font-semibold text-ink">{property.beds}</span>{" "}
                Beds
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath aria-hidden="true" className="h-4 w-4 text-copy/60" />
              <dt className="sr-only">Bathrooms</dt>
              <dd>
                <span className="font-semibold text-ink">
                  {formatBaths(property.baths)}
                </span>{" "}
                Baths
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Ruler aria-hidden="true" className="h-4 w-4 text-copy/60" />
              <dt className="sr-only">Area</dt>
              <dd>
                <span className="font-semibold text-ink">{property.area}</span> m²
              </dd>
            </div>
          </dl>

          <Link
            href={propertyHref}
            aria-label={`View details for ${property.name}`}
            className="mt-5 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-ink transition-colors duration-300 hover:text-brand"
          >
            View Details
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
