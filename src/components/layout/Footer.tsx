import { CalendarCheck2, MapPin } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../ui/BrandLogo';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl('default');

  return (
    <footer className="border-t border-slate-800/80 bg-[#0B1120] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Coluna 1: Marca e Resumo */}
          <div className="md:col-span-5">
            <a href="#inicio" className="group inline-block">
              <BrandLogo variant="light" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.footer.description}
            </p>
          </div>

          {/* Coluna 2: Área de Atendimento e Disponibilidade */}
          <div className="space-y-3 md:col-span-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
              Atendimento Local
            </h2>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
              <div>
                <p className="font-medium text-white">{siteConfig.contact.serviceArea}</p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {siteConfig.contact.cities.join(' • ')}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
              <p>{siteConfig.contact.availabilityShort}</p>
            </div>
          </div>

          {/* Coluna 3: Links Rápidos e WhatsApp */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
              Navegação e Contato
            </h2>
            <ul className="space-y-2 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              id="footer-whatsapp-cta"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{siteConfig.footer.ctaLabel}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.brand.name}. {siteConfig.footer.copyrightSuffix}
          </p>
          <p>{siteConfig.contact.availability}</p>
        </div>
      </div>
    </footer>
  );
}
