"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import { SearchForm } from "@/components/ui/SearchForm";
import { EASE } from "@/lib/motion";
import type { SearchFilters } from "@/lib/types";

const TRUST_AVATARS = [
  "/images/avatar-sarah.jpg",
  "/images/avatar-daniel.jpg",
  "/images/avatar-emily.jpg",
];

type HeroProps = {
  filters: SearchFilters;
};

export function Hero({ filters }: HeroProps) {
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0.3 : 0.75,
      ease: EASE,
      delay: reduceMotion ? 0 : delay,
    },
  });

  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden pb-20 pt-10 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      <div className="container-livly">
        <div className="grid items-end gap-9 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <motion.p
              {...rise(0.04)}
              className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-copy"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand"
              />
              Curated living · Est. 2008
            </motion.p>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,11.5vw,2.875rem)] font-bold leading-[1.03] tracking-[-0.048em] text-ink md:text-[4rem] lg:text-[clamp(4rem,5.4vw,5rem)]">
              <span className="block overflow-hidden pb-1">
                <motion.span {...rise(0.1)} className="block">
                  Find a Place
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span {...rise(0.18)} className="block">
                  {"You'll Love to"}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span {...rise(0.26)} className="block text-brand">
                  Call Home.
                </motion.span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4">
            <motion.div
              {...rise(0.24)}
              className="relative mb-7 hidden w-[198px] xl:block"
            >
              <div className="rotate-[3.5deg] overflow-hidden rounded-[24px] border-[5px] border-white bg-paper shadow-[0_24px_50px_-24px_rgba(24,16,12,0.45)]">
                <Image
                  src="/images/hero-detail.jpg"
                  alt="Warm modern living room with an oak wall, soft seating and garden views"
                  width={760}
                  height={560}
                  sizes="198px"
                  className="h-[132px] w-full object-cover"
                />
              </div>
              <span className="absolute -bottom-3 left-3 rotate-[3.5deg] rounded-full bg-ink px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-lg">
                Considered living
              </span>
            </motion.div>

            <motion.p
              {...rise(0.3)}
              className="max-w-[370px] text-[15px] leading-7 text-copy sm:text-base"
            >
              Discover exceptional properties and beautiful spaces designed
              around the way you live.
            </motion.p>

            <motion.div
              {...rise(0.38)}
              className="mt-6 flex items-center gap-3"
            >
              <div className="flex -space-x-2.5" aria-hidden="true">
                {TRUST_AVATARS.map((src) => (
                  <span
                    key={src}
                    className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-canvas bg-paper"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </span>
                ))}
              </div>
              <p className="text-xs leading-5 text-copy">
                <span className="font-semibold text-ink">2,400+</span> happy
                homeowners
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container-livly mt-10 sm:mt-12 lg:mt-14">
        <div className="relative">
          <motion.div
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.035 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reduceMotion ? 0.3 : 0.8,
              ease: EASE,
              delay: reduceMotion ? 0 : 0.12,
            }}
            className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#DDE4EC] sm:aspect-[16/10] lg:aspect-[1.9/1] lg:rounded-[36px] xl:aspect-[2.08/1]"
          >
            <Image
              src="/images/hero-villa.jpg"
              alt="Contemporary white villa with a turquoise pool and a sunlit terrace"
              fill
              priority
              sizes="(min-width: 1440px) 1312px, 100vw"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/10"
            />

            <div className="absolute left-6 top-6 hidden items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:inline-flex">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand-pale"
              />
              Featured residence · Casa Marea
            </div>

            <div className="absolute bottom-6 left-6 hidden items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-md lg:inline-flex">
              <span>Malibu, California</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/50" />
              <span>4 beds · 5 baths · 385 m²</span>
            </div>
          </motion.div>

          <div className="relative z-10 mx-auto -mt-8 w-[calc(100%-20px)] max-w-[430px] lg:absolute lg:bottom-9 lg:right-9 lg:mx-0 lg:mt-0 lg:w-[392px] lg:max-w-none xl:w-[408px]">
            <SearchForm initialFilters={filters} />
          </div>
        </div>
      </div>
    </section>
  );
}
