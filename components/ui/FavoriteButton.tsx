"use client";

import { Heart } from "lucide-react";

import { useFavorites } from "@/lib/favorites";

type FavoriteButtonProps = {
  propertyId: string;
  propertyName: string;
  className?: string;
};

export function FavoriteButton({
  propertyId,
  propertyName,
  className = "",
}: FavoriteButtonProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(propertyId);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(propertyId)}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite
          ? `Remove ${propertyName} from favorites`
          : `Save ${propertyName} to favorites`
      }
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/90 text-ink shadow-[0_8px_24px_-12px_rgba(24,16,12,0.5)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white active:scale-95 ${
        isFavorite ? "text-accent" : "hover:text-ink"
      } ${className}`}
    >
      <Heart
        aria-hidden="true"
        className={`h-[18px] w-[18px] transition-transform duration-300 ${
          isFavorite ? "scale-110 fill-current" : ""
        }`}
      />
    </button>
  );
}
