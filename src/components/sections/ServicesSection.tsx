import { Check, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { siteConfig, type ServiceIconKey } from '../../config/site';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

const serviceIcons: Record<ServiceIconKey, typeof Sparkles> = {
  sparkles: Sparkles,
  wrench: Wrench,
  'shield-check': ShieldCheck,
};

export function ServicesSection() {
  return (
    <section id="servicos" className="border-y border-slate-200/70 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase sm:text-sm">
              {siteConfig.servicesSection.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl lg:text-4xl">
              {siteConfig.servicesSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {siteConfig.servicesSection.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {siteConfig.services.map((service, index) => {
            const Icon = serviceIcons[service.iconKey];
            const ctaHref = buildWhatsAppUrl(service.whatsappMessageKey);

            return (
              <Reveal key={service.id} delay={index * 0.06} className="flex">
                <article
                  className={`flex w-full flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-7 ${
                    service.featured
                      ? 'border-sky-200 bg-gradient-to-b from-sky-50/55 to-white shadow-sm'
                      : 'border-slate-200/80 bg-[#F8FAFC]/60 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        service.featured
                          ? 'bg-[#0284C7] text-white shadow-sm'
                          : 'bg-sky-50 text-[#0284C7]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>

                    {service.featured && (
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-[#0369A1]">
                        Mais procurado
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#0F172A]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#0284C7]">{service.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-200/70 pt-5">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" strokeWidth={2.5} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    id={`service-cta-${service.id}`}
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{service.ctaLabel}</span>
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
