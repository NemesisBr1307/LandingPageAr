import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl('default');

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <a
        id="floating-whatsapp-cta"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar agora pelo WhatsApp para solicitar orçamento"
        className="group relative flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A]"
      >
        <span className="pointer-events-none hidden translate-x-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:inline-block">
          Orçamento no WhatsApp
        </span>

        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg shadow-emerald-950/25 transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#15803D]">
          <span
            aria-hidden="true"
            className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#22C55E]"
          />
          <WhatsAppIcon className="relative h-7 w-7" />
        </span>
      </a>
    </div>
  );
}
