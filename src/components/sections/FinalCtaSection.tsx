import { CalendarCheck2 } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function FinalCtaSection() {
  const whatsappUrl = buildWhatsAppUrl('default');

  return (
    <section className="bg-[#0F172A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0F172A] via-[#0B2545] to-[#0F172A] px-6 py-12 text-center shadow-2xl sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#38BDF8]/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#38BDF8] uppercase sm:text-sm">
                {siteConfig.finalCta.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                {siteConfig.finalCta.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {siteConfig.finalCta.subtitle}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-4">
                <a
                  id="final-whatsapp-cta"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-7 py-4 text-base font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>{siteConfig.finalCta.buttonLabel}</span>
                </a>

                <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm">
                  <CalendarCheck2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{siteConfig.finalCta.supportingNote}</span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
