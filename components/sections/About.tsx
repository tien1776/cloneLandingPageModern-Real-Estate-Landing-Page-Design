import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STATS = [
  { value: "1,200+", label: "Properties Listed" },
  { value: "2,400+", label: "Happy Clients" },
  { value: "18+", label: "Years of Experience" },
];

export function About() {
  return (
    <section id="about" className="section-pad scroll-mt-20">
      <div className="container-livly grid items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        <Reveal className="lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#E7E3DF] sm:aspect-[5/5] lg:aspect-[4/5] lg:rounded-[36px]">
              <Image
                src="/images/about-home.jpg"
                alt="Modern cedar and glass house glowing warmly among mature trees at dusk"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
              />
            </div>

            <div className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/90 px-4 py-2.5 text-xs font-medium text-ink shadow-[0_16px_36px_-22px_rgba(24,16,12,0.5)] backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand"
              />
              Portland, Oregon · Featured residence
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow="About Livly"
              title={
                <>
                  A Better Way to{" "}
                  <span className="text-brand">Find Your Place.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-8 text-copy">
              Livly began with a simple belief: finding a home should feel as
              considered as the home itself. Today we bring together local
              advisors, designers and market analysts who care about the details
              that make a place right for you.
            </p>
            <p className="mt-4 text-[15px] leading-7 text-copy">
              From the first conversation to the final set of keys, we keep the
              process clear, calm and entirely on your side — whether you are
              buying, selling or simply exploring what comes next.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="mt-9 grid grid-cols-3 gap-4 border-y border-line py-7 sm:gap-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-bold leading-none tracking-[-0.04em] text-ink">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-xs leading-5 text-copy sm:text-[13px]">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/#contact"
              className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand"
            >
              Meet a Livly advisor
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
