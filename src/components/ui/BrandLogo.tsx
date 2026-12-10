import { useState } from 'react';
import { Snowflake } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { resolveAssetUrl } from '../../utils/asset';

interface BrandLogoProps {
  /** Caminho opcional de imagem SVG/PNG da logo oficial (sobrescreve siteConfig.brand.logoUrl) */
  logoUrl?: string;
  /** Variante visual para fundo claro (dark) ou fundo escuro (light) */
  variant?: 'dark' | 'light';
  /** Exibe o subtítulo técnico discreto abaixo do nome */
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  logoUrl,
  variant = 'dark',
  showTagline = true,
  className = '',
}: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const resolvedLogoUrl = resolveAssetUrl(logoUrl ?? siteConfig.brand.logoUrl);
  const shouldRenderImage = Boolean(resolvedLogoUrl) && !imageFailed;

  const isLightText = variant === 'light';

  if (shouldRenderImage && resolvedLogoUrl) {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src={resolvedLogoUrl}
          alt={siteConfig.brand.logoAlt}
          onError={() => setImageFailed(true)}
          className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10 ${
          isLightText
            ? 'bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30'
            : 'bg-gradient-to-br from-[#0F172A] to-[#0284C7] text-white'
        }`}
      >
        <Snowflake className="h-5 w-5" strokeWidth={2.1} />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-sm font-bold tracking-tight sm:text-base ${
            isLightText ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          {siteConfig.brand.name}
        </span>
        {showTagline && siteConfig.brand.shortTagline && (
          <span
            className={`mt-0.5 text-[11px] font-medium tracking-wide ${
              isLightText ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {siteConfig.brand.shortTagline}
          </span>
        )}
      </span>
    </div>
  );
}
