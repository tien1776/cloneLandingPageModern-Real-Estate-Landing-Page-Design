import Link from "next/link";

type LogoProps = {
  inverted?: boolean;
  className?: string;
};

export function Logo({ inverted = false, className = "" }: LogoProps) {
  const markColor = inverted ? "#FDFDFE" : "#18100C";
  const lineColor = inverted ? "#18100C" : "#FDFDFE";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="34" height="34" rx="11" fill={markColor} />
        <path
          d="M10.5 25.5V15.8L18 10l7.5 5.8v9.7"
          fill="none"
          stroke={lineColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 25.5v-5.2h6v5.2"
          fill="none"
          stroke={lineColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="27" cy="10.2" r="2.4" fill="#6A92CA" />
      </svg>
      <span
        className={`font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.04em] ${
          inverted ? "text-white" : "text-ink"
        }`}
      >
        LIVLY<span className="text-brand-soft">.</span>
      </span>
    </span>
  );
}

export function LogoLink({
  inverted = false,
  className = "",
  onClick,
}: LogoProps & { onClick?: () => void }) {
  return (
    <Link
      href="/"
      aria-label="Livly — home"
      onClick={onClick}
      className={`inline-flex rounded-lg ${className}`}
    >
      <Logo inverted={inverted} />
    </Link>
  );
}
