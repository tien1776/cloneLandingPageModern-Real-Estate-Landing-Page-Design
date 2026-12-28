"use client";

import { ChevronDown, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { LOCATIONS, PRICE_BANDS, PROPERTY_TYPES } from "@/lib/data";
import { buildPropertiesHref, scrollToSection } from "@/lib/navigation";
import type { SearchFilters, SearchFormValues } from "@/lib/types";

const fieldClass =
  "h-12 w-full appearance-none rounded-xl border border-line bg-canvas px-4 pr-10 text-sm font-medium text-ink outline-none transition-colors duration-300 hover:border-brand-pale focus:border-brand focus:ring-2 focus:ring-brand/15";

type SearchFormProps = {
  initialFilters: SearchFilters;
};

export function SearchForm({ initialFilters }: SearchFormProps) {
  const router = useRouter();
  const location = initialFilters.location ?? "";
  const type = initialFilters.type ?? "";
  const price = initialFilters.price ?? "";

  const { register, handleSubmit, reset } = useForm<SearchFormValues>({
    defaultValues: { location, type, price },
  });

  useEffect(() => {
    reset({ location, type, price });
  }, [location, type, price, reset]);

  const onSubmit = (values: SearchFormValues) => {
    const href = buildPropertiesHref({
      location: values.location || undefined,
      type: values.type || undefined,
      price: values.price || undefined,
    });

    router.push(href, { scroll: false });
    window.requestAnimationFrame(() => scrollToSection("properties"));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Property search"
      className="rounded-[28px] border border-line/80 bg-white/95 p-6 shadow-[0_30px_70px_-32px_rgba(24,16,12,0.5)] backdrop-blur-xl sm:p-7"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
            Find your place
          </p>
          <h2 className="mt-1.5 font-display text-xl font-bold tracking-[-0.025em] text-ink">
            Search homes
          </h2>
        </div>
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-haze text-brand"
        >
          <Search className="h-[18px] w-[18px]" />
        </span>
      </div>

      <div className="mt-5 space-y-3.5">
        <div>
          <label
            htmlFor="search-location"
            className="mb-1.5 block text-xs font-medium text-copy"
          >
            Location
          </label>
          <div className="relative">
            <select
              id="search-location"
              className={fieldClass}
              {...register("location")}
            >
              <option value="">Any location</option>
              {LOCATIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-copy/60"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="search-type"
            className="mb-1.5 block text-xs font-medium text-copy"
          >
            Property type
          </label>
          <div className="relative">
            <select
              id="search-type"
              className={fieldClass}
              {...register("type")}
            >
              <option value="">Any property type</option>
              {PROPERTY_TYPES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-copy/60"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="search-price"
            className="mb-1.5 block text-xs font-medium text-copy"
          >
            Price range
          </label>
          <div className="relative">
            <select
              id="search-price"
              className={fieldClass}
              {...register("price")}
            >
              <option value="">Any price</option>
              {PRICE_BANDS.map((band) => (
                <option key={band.value} value={band.value}>
                  {band.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-copy/60"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-ink active:scale-[0.99]"
      >
        <Search aria-hidden="true" className="h-4 w-4" />
        Search Properties
      </button>
    </form>
  );
}
