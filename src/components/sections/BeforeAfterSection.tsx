import { CircleCheck, MoveHorizontal } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { resolveAssetUrl } from '../../utils/asset';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function BeforeAfterSection() {
  const cleaningWhatsappUrl = buildWhatsAppUrl('cleaning');

  return (
    <section
      id="antes-depois"
      className="border-y border-slate-200/70 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase sm:text-sm">
              {siteConfig.beforeAfter.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              {siteConfig.beforeAfter.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {siteConfig.beforeAfter.subtitle}
            </p>

            <ul className="mt-6 space-y-3">
              {siteConfig.beforeAfter.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <a
              id="before-after-whatsapp-cta"
              href={cleaningWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{siteConfig.beforeAfter.ctaLabel}</span>
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <BeforeAfterSlider
              beforeImageUrl={resolveAssetUrl(siteConfig.beforeAfter.beforeImageUrl)}
              afterImageUrl={resolveAssetUrl(siteConfig.beforeAfter.afterImageUrl)}
              beforeAlt={siteConfig.beforeAfter.beforeAlt}
              afterAlt={siteConfig.beforeAfter.afterAlt}
              beforeLabel={siteConfig.beforeAfter.beforeLabel}
              afterLabel={siteConfig.beforeAfter.afterLabel}
            />
            <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
              <MoveHorizontal className="h-4 w-4 text-[#0284C7]" />
              <span>{siteConfig.beforeAfter.instruction}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
