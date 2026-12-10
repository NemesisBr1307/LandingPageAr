import { Clock, FileCheck, Layers, ShieldCheck } from 'lucide-react';
import { siteConfig, type DifferentialIconKey } from '../../config/site';
import { Reveal } from '../ui/Reveal';

const differentialIcons: Record<DifferentialIconKey, typeof ShieldCheck> = {
  shield: ShieldCheck,
  clock: Clock,
  'file-check': FileCheck,
  layers: Layers,
};

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase sm:text-sm">
              {siteConfig.differentialsSection.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl lg:text-4xl">
              {siteConfig.differentialsSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {siteConfig.differentialsSection.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Bento Grid Responsivo */}
        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {siteConfig.differentials.items.map((item, index) => {
            const Icon = differentialIcons[item.iconKey];

            return (
              <Reveal key={item.id} delay={index * 0.05} className={item.colSpanClass}>
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${
                    item.highlight
                      ? 'border-sky-200/80 bg-gradient-to-br from-white via-white to-sky-50/70 shadow-sm'
                      : 'border-slate-200/80 bg-white shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  {item.showBrands && (
                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <p className="mb-2.5 text-xs font-medium tracking-wide text-slate-500 uppercase">
                        Principais marcas atendidas
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {siteConfig.differentials.brands.map((brand) => (
                          <span
                            key={brand}
                            className="rounded-lg border border-slate-200/90 bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-slate-700"
                          >
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
