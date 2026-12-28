"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";
import { EASE } from "@/lib/motion";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const active = TESTIMONIALS[index];

  const goTo = (nextIndex: number) => {
    if (nextIndex === index) return;
    setDirection(nextIndex > index ? 1 : -1);
    setIndex((nextIndex + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const goBy = (offset: number) => {
    const nextIndex =
      (index + offset + TESTIMONIALS.length) % TESTIMONIALS.length;
    setDirection(offset > 0 ? 1 : -1);
    setIndex(nextIndex);
  };

  const slide = {
    enter: (dir: number) =>
      reduceMotion ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 40 : -40 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      reduceMotion ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -40 : 40 },
  };

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      className="relative scroll-mt-20 overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-0 h-[520px] w-[520px] rounded-full bg-brand/25 blur-[130px]"
      />

      <div className="container-livly relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              dark
              index="05"
              eyebrow="Client stories"
              title="What Our Clients Say"
              description="Real people, real moves — and the kind of service that makes a big decision feel remarkably calm."
            />
          </Reveal>

          <Reveal delay={0.08} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goBy(-1)}
              aria-label="Previous testimonial"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink focus-visible:outline-brand-pale"
            >
              <ArrowLeft aria-hidden="true" className="h-[18px] w-[18px]" />
            </button>
            <span
              aria-live="polite"
              className="min-w-[72px] text-center font-display text-sm font-semibold tabular-nums tracking-[0.08em] text-white/55"
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(TESTIMONIALS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => goBy(1)}
              aria-label="Next testimonial"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink focus-visible:outline-brand-pale"
            >
              <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="relative lg:col-span-5">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-white/[0.06] sm:aspect-[16/10] lg:aspect-[4/5] lg:rounded-[36px]">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={active.id}
                    custom={direction}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.image}
                      alt={`Portrait of ${active.name}`}
                      fill
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      className="object-cover object-center"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/20"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-brand-pale"
                  />
                  Verified client
                </div>

                <span
                  aria-hidden="true"
                  className="absolute bottom-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md"
                >
                  <Quote className="h-[18px] w-[18px] fill-current" />
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:col-span-7 lg:rounded-[36px] lg:p-12">
              <div>
                <div
                  role="img"
                  aria-label={`${active.rating} out of 5 stars`}
                  className="flex items-center gap-1.5"
                >
                  {Array.from({ length: active.rating }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      aria-hidden="true"
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}
                </div>

                <div
                  aria-live="polite"
                  className="relative mt-7 min-h-[240px] sm:min-h-[210px] lg:min-h-[260px]"
                >
                  <AnimatePresence
                    mode="wait"
                    initial={false}
                    custom={direction}
                  >
                    <motion.blockquote
                      key={active.id}
                      custom={direction}
                      variants={slide}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p className="font-display text-[clamp(1.35rem,2.35vw,2.05rem)] font-medium leading-[1.42] tracking-[-0.028em] text-white">
                        “{active.quote}”
                      </p>
                    </motion.blockquote>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-base font-bold tracking-[-0.01em] text-white">
                    {active.name}
                  </p>
                  <p className="mt-1 text-sm text-white/55">
                    {active.role} · {active.location}
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Choose a testimonial"
                  className="flex items-center"
                >
                  {TESTIMONIALS.map((testimonial, dotIndex) => {
                    const isActive = dotIndex === index;
                    return (
                      <button
                        key={testimonial.id}
                        type="button"
                        onClick={() => goTo(dotIndex)}
                        aria-label={`Show testimonial from ${testimonial.name}`}
                        aria-current={isActive ? "true" : undefined}
                        className="flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-brand-pale"
                      >
                        <span
                          aria-hidden="true"
                          className={`block h-1.5 rounded-full transition-all duration-300 ${
                            isActive
                              ? "w-6 bg-brand-pale"
                              : "w-2 bg-white/25"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
