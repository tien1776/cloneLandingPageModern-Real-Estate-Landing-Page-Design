import type { SearchFilters } from "./types";

export function buildPropertiesHref(filters: SearchFilters = {}): string {
  const params = new URLSearchParams();

  if (filters.location) params.set("location", filters.location);
  if (filters.type) params.set("type", filters.type);
  if (filters.price) params.set("price", filters.price);
  if (filters.status) params.set("status", filters.status);

  const query = params.toString();
  return `/${query ? `?${query}` : ""}#properties`;
}

export function scrollToSection(id: string): void {
  if (typeof window === "undefined") return;

  const element = document.getElementById(id);
  if (!element) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  element.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
}
