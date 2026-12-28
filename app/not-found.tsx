import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-livly flex min-h-[68vh] flex-col items-start justify-center py-20">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-haze text-brand">
        <Compass aria-hidden="true" className="h-5 w-5" />
      </span>
      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-copy">
        404 / Page not found
      </p>
      <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-0.04em] text-ink">
        This address is off the market.
      </h1>
      <p className="mt-5 max-w-lg text-[15px] leading-7 text-copy">
        The page you are looking for may have moved, or it never existed. Let
        us point you back toward somewhere worth exploring.
      </p>
      <Link
        href="/"
        className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand"
      >
        <ArrowLeft
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
        />
        Back to Livly
      </Link>
    </section>
  );
}
