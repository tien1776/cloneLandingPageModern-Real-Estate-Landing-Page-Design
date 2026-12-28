import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Quote,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
import { INSIGHTS } from "@/lib/data";
import type { Insight } from "@/lib/types";

export function InsightArticle({ insight }: { insight: Insight }) {
  const otherInsights = INSIGHTS.filter(
    (item) => item.slug !== insight.slug,
  ).slice(0, 2);

  return (
    <article>
      <section className="pb-20 pt-8 sm:pt-10 lg:pb-28">
        <div className="container-livly">
          <Link
            href="/#insights"
            className="group inline-flex items-center gap-2 rounded-md text-sm font-medium text-copy transition-colors duration-300 hover:text-ink"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back to insights
          </Link>

          <header className="mx-auto mt-8 max-w-4xl text-center sm:mt-10">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-copy">
              <span className="rounded-full bg-haze px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                {insight.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-copy/60"
                />
                <time dateTime={insight.date}>{insight.dateLabel}</time>
              </span>
              <span aria-hidden="true" className="hidden text-mist sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="h-3.5 w-3.5 text-copy/60" />
                {insight.readTime}
              </span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.045em] text-ink">
              {insight.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-copy sm:text-lg">
              {insight.excerpt}
            </p>
          </header>

          <Reveal className="mt-10 lg:mt-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#E7E3DF] sm:aspect-[16/8] lg:rounded-[36px]">
              <Image
                src={insight.image}
                alt={insight.imageAlt}
                fill
                priority
                sizes="(min-width: 1440px) 1312px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="mx-auto mt-12 max-w-3xl lg:mt-16">
            {insight.paragraphs.slice(0, 2).map((paragraph) => (
              <p
                key={paragraph}
                className="mb-5 text-base leading-8 text-copy sm:text-[17px] sm:leading-9"
              >
                {paragraph}
              </p>
            ))}

            <blockquote className="my-10 rounded-[28px] border border-line bg-paper p-7 sm:p-9">
              <Quote
                aria-hidden="true"
                className="h-7 w-7 fill-brand text-brand"
              />
              <p className="mt-5 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium leading-[1.4] tracking-[-0.028em] text-ink">
                {insight.quote}
              </p>
              <footer className="mt-5 text-sm text-copy">
                — The Livly Journal
              </footer>
            </blockquote>

            {insight.paragraphs.slice(2).map((paragraph) => (
              <p
                key={paragraph}
                className="mb-5 text-base leading-8 text-copy sm:text-[17px] sm:leading-9"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-12 flex flex-col gap-6 rounded-[28px] border border-line bg-white p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="max-w-md">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                  Next step
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                  Ready to find your place?
                </h2>
                <p className="mt-2 text-sm leading-7 text-copy">
                  Browse our handpicked homes or speak with a Livly advisor
                  about what comes next.
                </p>
              </div>
              <Link
                href="/#properties"
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand sm:self-auto"
              >
                Explore properties
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-5xl border-t border-line pt-10">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
              More from the journal
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {otherInsights.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group flex gap-4 rounded-[22px] border border-line bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-brand-pale hover:shadow-[0_24px_50px_-36px_rgba(24,16,12,0.35)]"
                >
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#E7E3DF] sm:w-36">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="144px"
                      className="object-cover transition-transform duration-500 ease-livly group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-brand">
                      {item.title}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                      Read article
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
