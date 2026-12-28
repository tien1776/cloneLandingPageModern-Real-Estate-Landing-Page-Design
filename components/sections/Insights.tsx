import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INSIGHTS } from "@/lib/data";

export function Insights() {
  return (
    <section id="insights" className="section-pad scroll-mt-20">
      <div className="container-livly">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              index="06"
              eyebrow="The journal"
              title={
                <>
                  Insights for <span className="text-copy">Better Living</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.08} className="md:max-w-sm md:text-right">
            <p className="text-[15px] leading-7 text-copy">
              Ideas, market notes and design perspectives for people who care
              about where they live.
            </p>
          </Reveal>
        </div>

        <div className="mt-11 grid gap-x-6 gap-y-12 md:grid-cols-3 lg:mt-14">
          {INSIGHTS.map((insight, index) => (
            <Reveal key={insight.slug} delay={index * 0.08} className="h-full">
              <article className="group h-full">
                <Link
                  href={`/insights/${insight.slug}`}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#E7E3DF]">
                    <Image
                      src={insight.image}
                      alt={insight.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-livly group-hover:scale-[1.05]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-60"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm backdrop-blur-md">
                      {insight.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col pt-5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-copy">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-copy/60"
                        />
                        <time dateTime={insight.date}>{insight.dateLabel}</time>
                      </span>
                      <span aria-hidden="true" className="text-mist">
                        •
                      </span>
                      <span>{insight.readTime}</span>
                    </div>

                    <h3 className="mt-3 font-display text-[1.4rem] font-bold leading-[1.25] tracking-[-0.028em] text-ink transition-colors duration-300 group-hover:text-brand">
                      {insight.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-7 text-copy">
                      {insight.excerpt}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                      Read More
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
