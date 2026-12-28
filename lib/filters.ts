import { LOCATIONS, PRICE_BANDS, PROPERTY_STATUSES, PROPERTY_TYPES } from "./data";
import type {
  PriceBand,
  Property,
  PropertyStatus,
  PropertyType,
  SearchFilters,
} from "./types";

export function parseLocation(value: string | null): string {
  return value && LOCATIONS.includes(value) ? value : "";
}

export function parsePropertyType(value: string | null): "" | PropertyType {
  return PROPERTY_TYPES.find((type) => type === value) ?? "";
}

export function parsePriceBand(value: string | null): "" | PriceBand {
  return PRICE_BANDS.find((band) => band.value === value)?.value ?? "";
}

export function parseStatus(value: string | null): "" | PropertyStatus {
  return PROPERTY_STATUSES.find((status) => status === value) ?? "";
}

export function parseFilters(searchParams: URLSearchParams): SearchFilters {
  return {
    location: parseLocation(searchParams.get("location")) || undefined,
    type: parsePropertyType(searchParams.get("type")) || undefined,
    price: parsePriceBand(searchParams.get("price")) || undefined,
    status: parseStatus(searchParams.get("status")) || undefined,
  };
}

export function filterProperties(
  properties: Property[],
  filters: SearchFilters,
): Property[] {
  const band = filters.price
    ? PRICE_BANDS.find((option) => option.value === filters.price)
    : undefined;

  return properties.filter((property) => {
    if (filters.location && property.location !== filters.location) {
      return false;
    }
    if (filters.type && property.type !== filters.type) return false;
    if (filters.status && property.status !== filters.status) return false;
    if (
      band &&
      (property.priceValue < band.min || property.priceValue >= band.max)
    ) {
      return false;
    }
    return true;
  });
}
