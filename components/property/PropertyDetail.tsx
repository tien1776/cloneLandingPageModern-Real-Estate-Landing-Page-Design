import {
  ArrowLeft,
  ArrowUpRight,
  Bath,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  MapPin,
  Ruler,
  Tag,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { Reveal } from "@/components/ui/Reveal";
import { PROPERTIES } from "@/lib/data";
import type { Property } from "@/lib/types";

function formatBaths(baths: number): string {
  return Number.isInteger(baths) ? String(baths) : baths.toFixed(1);
}

export function PropertyDetail({ property }: { property: Property }) {
  const similarProperties = [
    ...PROPERTIES.filter(
      (item) => item.type === property.type && item.id !== property.id,
    ),
    ...PROPERTIES.filter(
      (item) => item.type !== property.type && item.id !== property.id,
    ),
  ].slice(0, 3);

  const facts = [
    {
      label: "Bedrooms",
      value: String(property.beds),
      Icon: BedDouble,
    },
    {
      label: "Bathrooms",
      value: formatBaths(property.baths),
      Icon: Bath,
    },
    {
      label: "Interior",
      value: `${property.area} m²`,
      Icon: Ruler,
    },
    {
      label: "Parking",
      value: `${property.parking} ${property.parking === 1 ? "space" : "spaces"}`,
      Icon: Car,
    },
    {
      label: "Year built",
      value: String(property.yearBuilt),
      Icon: CalendarDays,
    },
    {
      label: "Property type",
      value: property.type,
      Icon: Tag,
    },
  ];

  return (
    <article>
      <section className="pb-20 pt-8 sm:pt-10 lg:pb-28">
        <div className="container-livly">
          <Link
            href="/#properties"
            className="group inline-flex items-center gap-2 rounded-md text-sm font-medium text-copy transition-colors duration-300 hover:text-ink"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back to properties
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-copy">
                  {property.type}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-haze px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-brand"
                  />
                  {property.status}
                </span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.045em] text-ink">
                {property.name}
              </h1>
              <p className="mt-4 flex items-center gap-2 text-sm text-copy">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-brand"
                />
                {property.location}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-copy">
                {property.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 lg:justify-self-end">
              <div className="rounded-[28px] border border-line bg-white p-6 shadow-[0_24px_60px_-42px_rgba(24,16,12,0.35)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copy">
                  {property.priceUnit === "month"
                    ? "Monthly rent"
                    : "Asking price"}
                </p>
                <p className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-none tracking-[-0.04em] text-ink">
                  {property.price}
                  {property.priceUnit === "month" ? (
                    <span className="ml-1.5 font-sans text-sm font-medium tracking-normal text-copy">
                      / month
                    </span>
                  ) : null}
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href="/#contact"
                    className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-ink"
                  >
                    Arrange a viewing
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <FavoriteButton
                    propertyId={property.id}
                    propertyName={property.name}
                    className="h-12 w-12 shrink-0 border-line bg-paper"
                  />
                </div>
              </div>
            </div>
          </div>

          <Reveal className="mt-10 lg:mt-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#E7E3DF] sm:aspect-[16/9] lg:rounded-[36px]">
              <Image
                src={property.image}
                alt={property.imageAlt}
                fill
                priority
                sizes="(min-width: 1440px) 1312px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copy">
                The residence
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.035em] text-ink">
                A closer look
              </h2>

              <div className="mt-6 space-y-5">
                {property.description.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-8 text-copy">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h3 className="mt-10 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                Property highlights
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-6 text-copy"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-haze text-brand"
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <aside className="rounded-[28px] border border-line bg-paper p-6 sm:p-8 lg:sticky lg:top-28">
                <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                  At a glance
                </h2>
                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6">
                  {facts.map(({ label, value, Icon }) => (
                    <div key={label}>
                      <dt className="flex items-center gap-2 text-xs text-copy">
                        <Icon
                          aria-hidden="true"
                          className="h-4 w-4 text-brand"
                        />
                        {label}
                      </dt>
                      <dd className="mt-1.5 font-display text-base font-bold tracking-[-0.01em] text-ink">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 border-t border-line pt-6">
                  <p className="text-sm leading-7 text-copy">
                    Curious how this home feels in person? Our local advisor
                    can arrange a private viewing around your schedule.
                  </p>
                  <Link
                    href="/#contact"
                    className="group mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand"
                  >
                    Talk to an advisor
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <p className="mt-4 text-center text-xs text-copy">
                    Listed exclusively by Livly · {property.type}
                  </p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-20 lg:py-24">
        <div className="container-livly">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copy">
                Keep exploring
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold tracking-[-0.035em] text-ink">
                More homes to consider
              </h2>
            </div>
            <Link
              href="/#properties"
              className="group inline-flex items-center gap-2 self-start rounded-md text-sm font-semibold text-ink transition-colors duration-300 hover:text-brand sm:self-auto"
            >
              View all properties
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {similarProperties.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06} className="h-full">
                <PropertyCard property={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
