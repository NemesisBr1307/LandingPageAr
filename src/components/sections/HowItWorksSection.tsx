import { siteConfig } from '../../config/site';
import { Reveal } from '../ui/Reveal';

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase sm:text-sm">
              {siteConfig.howItWorks.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl lg:text-4xl">
              {siteConfig.howItWorks.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {siteConfig.howItWorks.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          {siteConfig.howItWorks.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <article className="relative flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] font-display text-sm font-bold text-[#38BDF8]">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-slate-200/80" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
