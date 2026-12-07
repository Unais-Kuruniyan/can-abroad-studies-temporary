import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, siteConfig } from "@/config/site";
import { footerLinks } from "@/data/navigation";
import { whatsappLink } from "@/lib/contact";
import { ButtonAnchor } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Dark call-to-action strip shown above the footer on every page (as in the reference). */
export function HotlineBar() {
  return (
    <div className="bg-navy-ink">
      <div className="container flex flex-col items-center justify-between gap-4 py-5 lg:flex-row lg:py-6">
        <p className="text-center text-base font-light text-white md:text-2xl lg:text-left xl:text-3xl">
          <span className="font-accent font-semibold">Not sure where to start?</span> We&rsquo;ve got you.
        </p>
        <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row lg:shrink-0">
          <ButtonAnchor href={contact.primary.tel} variant="accent" size="md" className="md:!px-6">
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            Direct Hotline
          </ButtonAnchor>
          <ButtonAnchor
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline-light"
            size="md"
            className="md:!px-6"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            WhatsApp Us
          </ButtonAnchor>
        </div>
      </div>
    </div>
  );
}

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-4 !text-lg !font-medium tracking-wide text-white md:!text-xl">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-[0.95rem] text-white/75 transition-colors duration-200 hover:text-white"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full border-[48px] border-white/[0.03]"
      />
      <div className="container relative pt-12 md:pt-20">
        {/* Primary contact row (mirrors the reference footer: Phone / Email / Office) */}
        <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="mb-2 !text-2xl !font-normal text-white md:!text-[1.75rem]">Phone</h2>
              <p className="text-lg leading-8 text-white/90">
                <a href={contact.primary.tel} className="hover:text-white hover:underline">
                  {contact.primary.display}
                </a>
                <br />
                <a href={contact.secondary.tel} className="hover:text-white hover:underline">
                  {contact.secondary.display}
                </a>
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="mb-2 !text-2xl !font-normal text-white md:!text-[1.75rem]">Email</h2>
              <p className="text-lg leading-8 break-words text-white/90">
                <a href={`mailto:${contact.email}`} className="hover:text-white hover:underline">
                  {contact.email}
                </a>
              </p>
            </div>
          </div>
          <div className="flex gap-4 md:col-span-2 lg:col-span-1">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="mb-2 !text-2xl !font-normal text-white md:!text-[1.75rem]">Visit Our Office</h2>
              <address className="text-lg leading-8 text-white/90 not-italic">
                {contact.address.name}
                {contact.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="CANBROAD - home" className="inline-block">
              <Image
                src="/images/branding/canbroad-logo-white.png"
                alt="CANBROAD"
                width={757}
                height={603}
                className="h-24 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/75">
              Since {siteConfig.foundedLabel}, CANBROAD has given students thorough and ongoing support
              throughout the study abroad experience.
            </p>
          </div>
          <LinkColumn title="Explore" links={footerLinks.explore} />
          <LinkColumn title="Study Destinations" links={footerLinks.destinations} />
          <LinkColumn title="Our Services" links={footerLinks.services} />
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 pb-20 text-center text-sm text-white/70 md:flex-row md:py-6 md:pr-20 md:text-base lg:pr-24">
          <p>&copy; {siteConfig.name}. All rights reserved.</p>
          <p>Overseas education consultancy &middot; Calicut, Kerala</p>
        </div>
      </div>
    </footer>
  );
}
