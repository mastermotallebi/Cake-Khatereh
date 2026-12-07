import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 bg-white ${
            compact ? 'w-9 h-9' : 'w-10 h-10'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-xl shrink-0 ${
            compact ? 'w-8 h-8' : 'w-9 h-9'
          } ${
            isLightText
              ? 'bg-white text-[var(--brand-dark)]'
              : 'bg-[var(--brand-dark)] text-white'
          }`}
          aria-hidden="true"
        >
          <span className="text-sm font-extrabold text-[var(--brand-primary)]">ک</span>
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.08em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-amber-200/90' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
