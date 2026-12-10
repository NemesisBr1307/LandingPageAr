import { siteConfig, type WhatsAppMessageKey } from '../config/site';

/**
 * Gera URL oficial do WhatsApp (wa.me) usando o número e as mensagens
 * centralizadas em src/config/site.ts.
 */
export function buildWhatsAppUrl(messageKeyOrCustom?: WhatsAppMessageKey | string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');

  const message =
    messageKeyOrCustom && messageKeyOrCustom in siteConfig.whatsappMessages
      ? siteConfig.whatsappMessages[messageKeyOrCustom as WhatsAppMessageKey]
      : messageKeyOrCustom || siteConfig.whatsappMessages.default;

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
