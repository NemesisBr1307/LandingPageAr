import { Star } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { Reveal } from '../ui/Reveal';

export function TestimonialsSection() {
  if (!siteConfig.testimonials.enabled) {
    return null;
  }

  return (
    <section
      id="depoimentos"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase sm:text-sm">
                {siteConfig.testimonials.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl lg:text-4xl">
                {siteConfig.testimonials.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {siteConfig.testimonials.subtitle}
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-3 self-start rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3 md:self-auto">
              <div className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="text-xs sm:text-sm">
                <span className="font-display font-bold text-[#0F172A]">
                  {siteConfig.testimonials.ratingSummary}
                </span>{' '}
                <span className="text-slate-600">{siteConfig.testimonials.ratingSourceLabel}</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {siteConfig.testimonials.items.map((review, index) => (
            <Reveal key={review.id} delay={index * 0.06} className="flex">
              <article className="flex w-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/70 p-6 shadow-xs transition-shadow hover:shadow-md sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5 text-amber-400"
                      aria-label={`${review.rating} de 5 estrelas`}
                    >
                      {Array.from({ length: review.rating }).map((_, starIndex) => (
                        <Star key={starIndex} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-[#0284C7]">
                      {review.serviceTag}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    “{review.text}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F172A] font-display text-xs font-bold text-white"
                    >
                      {review.name
                        .split(' ')
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join('')}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F172A]">{review.name}</p>
                      <p className="text-xs text-slate-500">{review.location}</p>
                    </div>
                  </div>

                  <span className="text-[11px] font-medium text-slate-400">{review.dateLabel}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
