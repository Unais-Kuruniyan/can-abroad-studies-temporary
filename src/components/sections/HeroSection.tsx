import Image from "next/image";
import { Phone } from "lucide-react";
import { contact } from "@/config/site";
import { destinations } from "@/data/destinations";
import { services } from "@/data/services";
import { getStat } from "@/data/stats";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { WaveBackdrop } from "@/components/ui/PageBanner";
import { Highlight } from "@/components/ui/SectionHeading";

const tickerItems = [
  ...destinations.map((d) => ({ text: d.name, kind: "destination" as const })),
  ...services.map((s) => ({ text: s.shortTitle, kind: "service" as const })),
];

export function HeroSection() {
  const admissions = getStat("admissions");
  const universities = getStat("universities");
  const countries = getStat("countries");

  return (
    <div className="bg-white">
      <section className="relative isolate flex min-h-[580px] items-center overflow-hidden bg-[linear-gradient(105deg,#202b78_0%,#303a96_100%)] pt-28 pb-16 text-white lg:min-h-[84dvh] lg:pt-36 lg:pb-20">
        <WaveBackdrop />
        {/* Orbit ring echoing the CANBROAD emblem */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-[26rem] w-[26rem] rounded-full border border-white/10 lg:-top-16 lg:right-12 lg:h-[38rem] lg:w-[38rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-20 bottom-12 hidden h-72 w-72 rounded-full border border-white/10 lg:block"
        />

        <div className="relative z-10 container">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="animate-[hero-in_0.85s_cubic-bezier(0.22,1,0.36,1)_both] md:pl-4 xl:pl-16">
              <p className="mb-3 text-base font-light tracking-wide text-white/85 md:text-2xl">
                Navigating Your Global Education Journey
              </p>
              <h1 className="!text-white [text-wrap:balance]">
                Your Global Education <br className="hidden sm:block" />
                Journey Starts{" "}
                <Highlight className="!text-white">Here.</Highlight>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
                Since April 2021, CANBROAD has supported ambitious students with course advice,
                counselling, university applications, visa assistance and accommodation across 8
                study destinations.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href="/contact#enquiry" variant="accent" size="lg">
                  Free Counselling
                </ButtonLink>
                <ButtonLink href="/destinations" variant="outline-light" size="lg">
                  Explore Destinations
                </ButtonLink>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[300px] items-center justify-center sm:max-w-[350px] lg:max-w-[420px]">
              <div
                aria-hidden="true"
                className="animate-[float_7s_ease-in-out_infinite] absolute inset-4 rounded-full bg-white/10 backdrop-blur-sm"
              />
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-full border-[10px] border-white/15 bg-surface shadow-2xl">
                <Image
                  src="/images/hero/hero-student.jpg"
                  alt="Smiling international student holding a passport and boarding pass"
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 340px"
                  className="object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-2 left-4 rounded-2xl border border-line bg-white px-4 py-2.5 text-navy-deep shadow-lg sm:-left-4">
                <p className="!text-xs font-medium tracking-wider text-brand-red uppercase">Since 2021</p>
                <p className="!text-sm font-medium text-navy-deep">
                  {universities.value}+ Partner Universities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick stats & hotline strip (matches reference band directly below hero) */}
      <div className="container">
        <div className="flex flex-col items-center justify-between gap-4 py-5 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-lg font-light text-navy-deep md:justify-start md:text-left md:text-2xl">
            <span className="inline-flex items-baseline gap-1.5">
              <strong className="font-accent font-semibold italic text-navy">
                {admissions.value}+
              </strong>
              <span>{admissions.label}</span>
            </span>
            <span aria-hidden="true" className="hidden text-muted md:inline">
              |
            </span>
            <span className="inline-flex items-baseline gap-1.5">
              <strong className="font-accent font-semibold italic text-navy">
                {universities.value}+
              </strong>
              <span>{universities.label}</span>
            </span>
            <span aria-hidden="true" className="hidden text-muted md:inline">
              |
            </span>
            <span>
              Trusted Guidance Across{" "}
              <strong className="font-accent font-semibold italic text-navy">
                {countries.value} Countries
              </strong>
            </span>
          </div>

          <ButtonAnchor
            href={contact.primary.tel}
            variant="primary"
            size="lg"
            className="w-full max-w-xs md:w-auto md:!rounded-[20px] md:!text-2xl"
          >
            <Phone className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
            Direct Hotline
          </ButtonAnchor>
        </div>
      </div>

      {/* Infinite marquee strip of CANBROAD's verified destinations & services */}
      <div className="overflow-hidden border-y border-line bg-white py-5">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1 || undefined}>
              {tickerItems.map((item) => (
                <span
                  key={`${dup}-${item.text}`}
                  className="mx-5 inline-flex items-center gap-3 text-base font-normal text-navy-deep md:mx-8 md:text-lg"
                >
                  <span
                    aria-hidden="true"
                    className={
                      item.kind === "destination"
                        ? "h-2 w-2 rounded-full bg-brand-red"
                        : "h-2 w-2 rounded-full bg-navy"
                    }
                  />
                  {item.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
