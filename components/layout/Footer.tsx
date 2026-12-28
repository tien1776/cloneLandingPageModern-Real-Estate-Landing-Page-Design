import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { ContactForm } from "@/components/ui/ContactForm";
import { LogoLink } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildPropertiesHref } from "@/lib/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Properties", href: "/#properties" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Insights", href: "/#insights" },
  { label: "Contact", href: "/#contact" },
];

const PROPERTY_LINKS = [
  { label: "Apartments", href: buildPropertiesHref({ type: "Apartments" }) },
  { label: "Villas", href: buildPropertiesHref({ type: "Villas" }) },
  { label: "Houses", href: buildPropertiesHref({ type: "Houses" }) },
  { label: "Penthouses", href: buildPropertiesHref({ type: "Penthouses" }) },
  {
    label: "New Listings",
    href: buildPropertiesHref({ status: "New Listing" }),
  },
];

type SocialIconProps = {
  className?: string;
};

function InstagramIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function LinkedinIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  );
}

function FacebookIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "Livly on Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { label: "Livly on LinkedIn", href: "https://www.linkedin.com/", Icon: LinkedinIcon },
  { label: "Livly on Facebook", href: "https://www.facebook.com/", Icon: FacebookIcon },
];

const footerLinkClass =
  "rounded-md text-sm text-white/65 transition-colors duration-300 hover:text-white";

export function Footer() {
  return (
    <footer id="contact" className="on-dark scroll-mt-20 bg-ink text-white">
      <div className="container-livly">
        <div className="grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-6">
            <SectionHeading
              dark
              index="07"
              eyebrow="Get in touch"
              title={
                <>
                  {"Let's start a "}
                  <span className="text-brand-pale">conversation.</span>
                </>
              }
              description="Tell us what you are looking for — or what you are ready to move on from. A Livly advisor will reply within one business day."
            />

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <a
                href="mailto:hello@livly.homes"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-brand-pale transition-colors duration-300 group-hover:bg-brand group-hover:text-white"
                >
                  <Mail className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    Email us
                  </span>
                  <span className="mt-1 block truncate text-sm font-medium text-white">
                    hello@livly.homes
                  </span>
                </span>
              </a>

              <a
                href="tel:+14155550142"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-brand-pale transition-colors duration-300 group-hover:bg-brand group-hover:text-white"
                >
                  <Phone className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    Call us
                  </span>
                  <span className="mt-1 block text-sm font-medium text-white">
                    +1 (415) 555-0142
                  </span>
                </span>
              </a>
            </div>

            <p className="mt-6 flex items-start gap-3 text-sm leading-6 text-white/55">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-pale"
              />
              <span>
                214 Madison Avenue, Suite 8
                <br />
                New York, NY 10016
              </span>
            </p>
          </div>

          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>

        <div className="grid gap-6 border-t border-white/10 py-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-pale">
              The Livly Letter
            </p>
            <h2 className="mt-2 max-w-md font-display text-2xl font-bold leading-snug tracking-[-0.025em] text-white">
              Fresh homes and thoughtful reads, once a month.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <NewsletterForm />
          </div>
        </div>

        <div className="grid gap-10 border-t border-white/10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <LogoLink inverted />
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              A modern real estate studio for people who believe home should
              feel extraordinary — and unmistakably like their own.
            </p>
            <ul className="mt-6 flex items-center gap-2.5" aria-label="Social media">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-navigation" className="lg:col-span-2">
            <h3
              id="footer-navigation"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40"
            >
              Navigation
            </h3>
            <ul className="mt-5 space-y-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-properties" className="lg:col-span-3">
            <h3
              id="footer-properties"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40"
            >
              Properties
            </h3>
            <ul className="mt-5 space-y-3.5">
              {PROPERTY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Visit &amp; Contact
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm leading-6 text-white/65">
              <li>
                <a href="mailto:hello@livly.homes" className={footerLinkClass}>
                  hello@livly.homes
                </a>
              </li>
              <li>
                <a href="tel:+14155550142" className={footerLinkClass}>
                  +1 (415) 555-0142
                </a>
              </li>
              <li>
                214 Madison Avenue, Suite 8
                <br />
                New York, NY 10016
              </li>
              <li className="text-white/45">Mon–Fri · 9:00am–6:00pm ET</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Livly Real Estate. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Made for thoughtful living.</span>
            <Link
              href="/#home"
              className="inline-flex items-center gap-1.5 rounded-md font-medium text-white/70 transition-colors duration-300 hover:text-white"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
