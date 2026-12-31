import { ArrowRight, ArrowUpRight, CalendarDays, MapPin, Ticket } from "lucide-react";
import { profile } from "../data/profile";
import { getResponsiveImageProps } from "../lib/responsiveImage";
import type { ScheduleEvent, SocialLink } from "../types";
import { ExternalButton } from "./ExternalButton";

type HeroProps = {
  nextEvent?: ScheduleEvent;
  socialLinks: SocialLink[];
};

export function Hero({ nextEvent, socialLinks }: HeroProps) {
  const goldenGlassHomepage = nextEvent?.id === "yukako-golden-glass-2026-11"
    ? nextEvent.links.find((link) => link.url === "https://yukamarilyn.hp.peraichi.com/")?.url
    : undefined;

  return (
    <section id="top" className="yukako-hero relative border-b border-champagne/40 text-porcelain">
      <div className="relative mx-auto grid max-w-6xl grid-cols-[1.12fr_1fr] items-center gap-x-4 gap-y-5 px-4 py-6 sm:gap-x-8 sm:px-8 sm:py-10 lg:grid-cols-[1.35fr_1fr] lg:gap-x-20 lg:py-12">
        <div className="min-w-0 self-end max-sm:self-center">
          <p className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold min-[360px]:tracking-widest text-[#f3d99f] sm:text-sm">
            <span className="h-px w-3 bg-champagne min-[360px]:w-5 sm:w-10" aria-hidden="true" />
            非公式応援ポータル
          </p>
          <h1 className="mt-4 font-display text-[clamp(1.38rem,7vw,3.75rem)] leading-tight tracking-wide lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-1 font-display text-base italic tracking-wider text-[#f3d99f] sm:text-2xl">{profile.romaji}</p>
          <p className="mt-5 text-[clamp(0.75rem,3.45vw,1rem)] leading-7 text-porcelain/90 [text-wrap:balance] lg:text-xl lg:leading-9">
            {profile.catchCopy}
          </p>
        </div>

        {profile.heroImage && (
          <div className="yukako-photo-stage relative w-full max-w-[25rem] justify-self-center border border-champagne/70 bg-white/5 p-1.5 sm:col-start-2 sm:row-span-3 sm:row-start-1 sm:p-2">
            <img
              {...getResponsiveImageProps(profile.heroImage, "(min-width: 1024px) 400px, 46vw")}
              alt="客席に向かい、舞台の上で片手を上げる吉井優花子さん"
              loading="eager"
              {...{ fetchpriority: "high" }}
              className="block h-auto w-full object-contain"
            />
          </div>
        )}

        <div className="col-span-full min-w-0 sm:col-span-1">
          {nextEvent ? (
            <a
              href={`#event-${nextEvent.id}`}
              className="group block border-l-4 border-champagne bg-porcelain px-4 py-4 text-ink shadow-paper transition hover:bg-[#fff5df] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne lg:px-6 lg:py-5"
            >
              <span className="flex items-center justify-between gap-2 text-xs font-bold text-rosefog">
                <span className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  次の出演
                </span>
                <span className="flex items-center gap-1">
                  詳細へ <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
              <strong className="mt-2 block font-display text-xl leading-snug sm:text-2xl">{nextEvent.shortTitle}</strong>
              <span className="mt-1 block text-sm font-bold leading-6 text-rosefog [text-wrap:pretty] lg:text-base">{nextEvent.displayDate}</span>
              <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/80">
                {nextEvent.venue && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 shrink-0 text-champagneInk" aria-hidden="true" />
                    {nextEvent.venue}
                  </span>
                )}
                {nextEvent.badges.includes("参加申込終了") && (
                  <span className="border border-champagne/50 px-2 py-0.5 text-xs font-bold">参加申込終了</span>
                )}
              </span>
            </a>
          ) : (
            <p className="border-y border-champagne/50 py-4 text-sm leading-7">
              今後の出演予定は、発表があり次第ここに載せます。
            </p>
          )}
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm font-bold">
            <a
              href={nextEvent ? "#schedule" : "#highlights"}
              className="flex min-h-11 items-center justify-center bg-[#f3d99f] px-2 text-center text-ink hover:bg-porcelain"
            >
              {nextEvent ? "出演予定を見る" : "これまでの歩みを見る"}
            </a>
            <a href="#updates" className="flex min-h-11 items-center justify-center border border-champagne/80 px-2 hover:bg-white/10">
              最新情報を見る
            </a>
          </div>
          {goldenGlassHomepage && (
            <ExternalButton href={goldenGlassHomepage} variant="gold" className="mt-3 px-5">
              <Ticket className="h-4 w-4" aria-hidden="true" />
              公演HP・チケット案内
            </ExternalButton>
          )}
        </div>

        <nav aria-label="優花子さんのSNS" className="col-span-full flex flex-wrap items-center justify-between gap-x-1 self-start sm:col-span-1 sm:justify-start lg:gap-x-5">
          {socialLinks.filter((link) => link.kind !== "showroom").slice(0, 4).map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={link.handle}
              aria-label={`${link.label}を開く（${link.handle}）`}
              className="inline-flex min-h-11 items-center gap-1 text-[11px] min-[360px]:text-xs font-semibold text-porcelain/90 underline-offset-4 hover:underline lg:text-sm"
            >
              {link.label}
              <ArrowUpRight className="hidden h-3 w-3 text-champagne min-[390px]:block" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
