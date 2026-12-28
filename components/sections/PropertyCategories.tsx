"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORIES, PROPERTIES } from "@/lib/data";
import { buildPropertiesHref, scrollToSection } from "@/lib/navigation";

export function PropertyCategories() {
  const router = useRouter();

  return (
    <section id="explore" className="scroll-mt-24 pb-4 pt-4 sm:pb-8 lg:pb-10">
      <div className="container-livly">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              index="01"
              eyebrow="Explore"
              title="Explore Properties"
            />
          </Reveal>
          <Reveal delay={0.08} className="md:max-w-sm md:text-right">
            <p className="text-[15px] leading-7 text-copy">
              Four distinct ways to live well. Find the collection that feels
              most like you, then let us take it from there.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-12 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => {
            const href = buildPropertiesHref({ type: category.name });
            const count = PROPERTIES.filter(
              (property) => property.type === category.name,
            ).length;

            return (
              <Reveal key={category.name} delay={index * 0.07}>
                <Link
                  href={href}
                  onClick={(event) => {
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey ||
                      event.button !== 0
                    ) {
                      return;
                    }
                    event.preventDefault();
                    router.push(href, { scroll: false });
                    window.requestAnimationFrame(() =>
                      scrollToSection("properties"),
                    );
                  }}
                  className="group relative block overflow-hidden rounded-[22px] bg-[#E8E4E0] sm:rounded-[28px]"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-livly group-hover:scale-[1.06]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent"
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 sm:p-5 lg:p-6">
                      <div className="min-w-0">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/65 sm:text-[11px]">
                          {count} {count === 1 ? "residence" : "residences"}
                        </p>
                        <h3 className="mt-1 font-display text-base font-bold leading-tight tracking-[-0.03em] text-white min-[380px]:text-[1.1rem] sm:mt-1.5 sm:text-2xl lg:text-[1.7rem]">
                          {category.name}
                        </h3>
                        <p className="mt-1.5 hidden text-sm leading-6 text-white/70 sm:block">
                          {category.tagline}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="mb-1 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-ink sm:inline-flex"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
