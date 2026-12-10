import { useState } from 'react';
import { ArrowDown, CircleCheck, Clock, MapPin, ShieldCheck, Snowflake } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { resolveAssetUrl } from '../../utils/asset';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);
  const heroImageUrl = resolveAssetUrl(siteConfig.hero.media.imageUrl);
  const whatsappUrl = buildWhatsAppUrl('default');

  const trustIcons = [ShieldCheck, CircleCheck, Clock] as const;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#F8FAFC] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Gradiente radial sutil de frescor (Clean Tech) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[540px] rounded-full bg-sky-200/35 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Coluna de Texto e Conversão */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[#0284C7]" />
              <span>{siteConfig.hero.badge}</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              {siteConfig.hero.headline}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {siteConfig.hero.subtitle}
            </p>
          </Reveal>

          {/* CTAs Principais */}
          <Reveal delay={0.15}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                id="hero-whatsapp-cta"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{siteConfig.hero.primaryCtaLabel}</span>
              </a>

              <a
                id="hero-services-link"
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-[#0F172A] shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <span>{siteConfig.hero.secondaryCtaLabel}</span>
                <ArrowDown className="h-4 w-4 text-slate-500" />
              </a>
            </div>
          </Reveal>

          {/* Selos de Confiança */}
          <Reveal delay={0.2}>
            <ul className="mt-8 grid gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-3">
              {siteConfig.hero.trustBadges.map((badge, index) => {
                const Icon = trustIcons[index % trustIcons.length];
                return (
                  <li key={badge} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0284C7]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{badge}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* Coluna Visual à Direita (Foto realista com fallback estilizado) */}
        <div className="lg:col-span-5">
          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-xl shadow-slate-900/5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
                {heroImageUrl && !imageError ? (
                  <img
                    src={heroImageUrl}
                    alt={siteConfig.hero.media.imageAlt}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#0B2545] to-[#0284C7] p-6 text-center text-white">
                    <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                      <Snowflake className="h-7 w-7 text-[#38BDF8]" />
                    </span>
                    <p className="font-display text-lg font-bold">
                      {siteConfig.hero.media.captionTitle}
                    </p>
                    <p className="mt-1 text-xs text-sky-100/85">
                      {siteConfig.hero.media.captionSubtitle}
                    </p>
                    <span className="mt-4 rounded-full bg-white/10 px-3 py-1 text-[11px] text-sky-100">
                      Substitua em public/images/hero-ac.jpg
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1.5">
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    {siteConfig.hero.media.captionTitle}
                  </p>
                  <p className="text-xs text-slate-500">
                    {siteConfig.hero.media.captionSubtitle}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-[#0284C7]">
                  Split &amp; Inverter
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
