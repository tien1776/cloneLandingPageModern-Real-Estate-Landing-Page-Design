import {
  ArrowUpRight,
  BadgeDollarSign,
  Compass,
  Home,
  KeyRound,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Service = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const SERVICES: Service[] = [
  {
    title: "Buy a Property",
    description:
      "From the first viewing to the final keys, we help you find and secure a home that fits the way you want to live.",
    Icon: Home,
  },
  {
    title: "Sell Your Property",
    description:
      "Position your home with sharp pricing, beautiful storytelling and a qualified buyer network that values it.",
    Icon: BadgeDollarSign,
  },
  {
    title: "Rent a Home",
    description:
      "Thoughtfully managed rentals with transparent terms and homes that are ready for real life from day one.",
    Icon: KeyRound,
  },
  {
    title: "Property Consulting",
    description:
      "Local market intelligence and clear, unbiased advice for every stage of your property journey — from first look to long-term hold.",
    Icon: Compass,
  },
  {
    title: "Mortgage Advisory",
    description:
      "Straightforward guidance on financing, lending and structure, so you can move forward with confidence and a plan that fits.",
    Icon: Landmark,
  },
];

export function Services() {
  return (
    <section id="services" className="section-pad scroll-mt-20 bg-haze">
      <div className="container-livly">
        <Reveal className="mx-auto flex max-w-3xl justify-center">
          <SectionHeading
            align="center"
            index="04"
            eyebrow="Our services"
            title={
              <>
                Everything You Need,{" "}
                <span className="text-copy">All in One Place.</span>
              </>
            }
            description="One team, one clear plan — whether you are buying, selling, renting or simply exploring what comes next."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-6">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 0.06}
              className={`h-full ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${index === 4 ? "md:col-span-2 lg:col-span-3" : ""}`}
            >
              <Link
                href="/#contact"
                className="group flex h-full flex-col rounded-[28px] border border-white bg-white/85 p-6 shadow-[0_1px_0_rgba(24,16,12,0.03)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-livly hover:-translate-y-1.5 hover:border-brand-pale/70 hover:bg-white hover:shadow-[0_28px_56px_-32px_rgba(24,16,12,0.28)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line/70 bg-white text-brand shadow-sm transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white"
                  >
                    <service.Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-xs font-semibold tracking-[0.18em] text-copy/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-[1.4rem] font-bold leading-tight tracking-[-0.028em] text-ink sm:text-[1.5rem]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-copy">
                  {service.description}
                </p>

                <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                  Talk to an advisor
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
