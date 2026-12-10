import { useState } from 'react';
import { ArrowLeftRight, Sparkles, Wind } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImageUrl?: string;
  afterImageUrl?: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
}

function EvaporatorFallback({ variant }: { variant: 'before' | 'after' }) {
  const isBefore = variant === 'before';

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center p-6 text-center ${
        isBefore
          ? 'bg-gradient-to-br from-slate-700 via-slate-800 to-stone-800 text-slate-100'
          : 'bg-gradient-to-br from-sky-50 via-white to-cyan-50 text-slate-900'
      }`}
    >
      <div
        className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl ${
          isBefore
            ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30'
            : 'bg-sky-500/15 text-sky-600 ring-1 ring-sky-500/25'
        }`}
      >
        {isBefore ? <Wind className="h-7 w-7 opacity-80" /> : <Sparkles className="h-7 w-7" />}
      </div>
      <p className="font-display text-base font-bold sm:text-lg">
        {isBefore ? 'Evaporadora com acúmulo de poeira e fungos' : 'Evaporadora e turbina higienizadas'}
      </p>
      <p className={`mt-1 max-w-xs text-xs sm:text-sm ${isBefore ? 'text-slate-300' : 'text-slate-600'}`}>
        {isBefore
          ? 'Fluxo de ar bloqueado, mau cheiro e maior consumo elétrico.'
          : 'Aletas limpas, ar puro circulando e eficiência restaurada.'}
      </p>
      <span
        className={`mt-3 rounded-full px-3 py-1 text-[11px] font-medium ${
          isBefore ? 'bg-black/25 text-slate-300' : 'bg-sky-100 text-sky-800'
        }`}
      >
        Substitua em public/images/{isBefore ? 'before-cleaning.jpg' : 'after-cleaning.jpg'}
      </span>
    </div>
  );
}

export function BeforeAfterSlider({
  beforeImageUrl,
  afterImageUrl,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);

  const showBeforeImg = Boolean(beforeImageUrl) && !beforeError;
  const showAfterImg = Boolean(afterImageUrl) && !afterError;

  return (
    <div className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-900 shadow-lg sm:aspect-[16/9]">
      {/* Camada "Depois" (base à direita) */}
      <div className="absolute inset-0">
        {showAfterImg ? (
          <img
            src={afterImageUrl}
            alt={afterAlt}
            loading="lazy"
            onError={() => setAfterError(true)}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <EvaporatorFallback variant="after" />
        )}
      </div>

      {/* Camada "Antes" (recortada à esquerda conforme o slider) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {showBeforeImg ? (
          <img
            src={beforeImageUrl}
            alt={beforeAlt}
            loading="lazy"
            onError={() => setBeforeError(true)}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <EvaporatorFallback variant="before" />
        )}
      </div>

      {/* Etiquetas fixas Antes / Depois */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 sm:top-4 sm:left-4">
        <span className="inline-flex items-center rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
          {beforeLabel}
        </span>
      </div>
      <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 sm:top-4 sm:right-4">
        <span className="inline-flex items-center rounded-full bg-[#0284C7]/95 px-3 py-1 text-xs font-semibold tracking-wide text-white shadow-sm backdrop-blur-sm">
          {afterLabel}
        </span>
      </div>

      {/* Input range acessível cobrindo toda a área para mouse, touch e teclado */}
      <input
        id="before-after-range"
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Comparar antes e depois da higienização"
        aria-valuetext={`${position}% antes e ${100 - position}% depois`}
        className="peer absolute inset-0 z-20 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />

      {/* Linha divisória e pegador visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(15,23,42,0.55)] peer-focus-visible:[&>div]:ring-4 peer-focus-visible:[&>div]:ring-sky-400/70"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0F172A] text-white shadow-xl transition-transform duration-150 sm:h-12 sm:w-12">
          <ArrowLeftRight className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
