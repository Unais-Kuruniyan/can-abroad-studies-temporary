import { Building2, Globe, GraduationCap, Users } from "lucide-react";
import { siteConfig, tourVideo } from "@/config/site";
import { stats } from "@/data/stats";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoFacade } from "@/components/ui/VideoFacade";

const iconMap = {
  universities: Building2,
  countries: Globe,
  admissions: GraduationCap,
  team: Users,
} as const;

export function StatsResultsSection() {
  return (
    <section className="section-pad bg-surface">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Our Track Record"
            before="Real"
            highlight="Results"
            after={"\nTrusted. Proven."}
          />
        </Reveal>

        <div className="mt-12 grid items-center gap-10 md:mt-20 lg:grid-cols-2 lg:gap-12">
          <Reveal direction="left">
            <div className="grid grid-cols-2 gap-4 md:gap-5">
              {stats.map((stat, i) => {
                const dark = i === 1 || i === 2;
                const Icon = iconMap[stat.id as keyof typeof iconMap] ?? Globe;
                return (
                  <div
                    key={stat.id}
                    className={
                      dark
                        ? "flex flex-col justify-between rounded-2xl bg-navy-deep p-5 text-white shadow-lift md:p-8"
                        : "flex flex-col justify-between rounded-2xl border border-line bg-white p-5 text-navy-deep shadow-card md:p-8"
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          dark ? "bg-white/15 text-white" : "bg-surface text-navy"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          dark ? "bg-brand-red" : "bg-navy/25"
                        }`}
                      />
                    </div>
                    <div className="mt-5">
                      <p
                        className={`font-sans text-4xl font-normal md:text-5xl ${
                          dark ? "text-white" : "text-navy-deep"
                        }`}
                      >
                        <CountUp value={stat.value} suffix={stat.id === "countries" ? "" : "+"} />
                      </p>
                      <h3
                        className={`mt-2 !text-lg !font-medium md:!text-xl ${
                          dark ? "!text-white/90" : "!text-body"
                        }`}
                      >
                        {stat.label}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-base leading-relaxed text-body md:text-lg">
              Since its foundation in {siteConfig.foundedLabel}, CANBROAD has strived to provide
              students with thorough and ongoing support throughout the study abroad experience.
            </p>
          </Reveal>

          <Reveal direction="right">
            <div className="rounded-3xl border border-line bg-white p-3 shadow-card md:p-4">
              <VideoFacade
                youtubeId={tourVideo.youtubeId}
                title="Take a Tour with CANBROAD"
                watchUrl={tourVideo.watchUrl}
              />
              <div className="flex items-center justify-between px-2 pt-4 pb-1 text-sm text-muted">
                <span>Take a Tour — CANBROAD Overview</span>
                <a
                  href={tourVideo.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-navy hover:text-brand-red"
                >
                  Watch on YouTube &rarr;
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
