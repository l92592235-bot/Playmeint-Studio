import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  DEFAULT_ACTIVE_GAME_ID,
  DEFAULT_BRAND,
  SHOWCASE_GAMES,
  type BrandConfig,
  type SectorTheme,
  type ShowcaseGame,
} from '../config';
import { normalizeHex } from '../utils/color';

interface BrandSimulatorProps {
  brand: BrandConfig;
  activeGameId: SectorTheme;
  onSelectGamePreset: (game: ShowcaseGame) => void;
  onUpdateBrand: (partial: Partial<BrandConfig>) => void;
  onReset: () => void;
}

export function BrandSimulator({
  brand,
  activeGameId,
  onSelectGamePreset,
  onUpdateBrand,
  onReset,
}: BrandSimulatorProps) {
  const [hexDraft, setHexDraft] = useState(brand.accentColor);

  useEffect(() => {
    setHexDraft(brand.accentColor);
  }, [brand.accentColor]);

  const handleHexChange = (raw: string) => {
    setHexDraft(raw);
    const cleaned = raw.trim();
    if (/^#?([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(cleaned)) {
      const normalized = normalizeHex(cleaned.startsWith('#') ? cleaned : `#${cleaned}`);
      onUpdateBrand({ accentColor: normalized });
    }
  };

  const handleHexBlur = () => {
    const normalized = normalizeHex(hexDraft, brand.accentColor);
    setHexDraft(normalized);
    if (normalized !== brand.accentColor) {
      onUpdateBrand({ accentColor: normalized });
    }
  };

  const isDefaultState =
    activeGameId === DEFAULT_ACTIVE_GAME_ID &&
    brand.brandName === DEFAULT_BRAND.brandName &&
    brand.couponCode === DEFAULT_BRAND.couponCode &&
    brand.accentColor === DEFAULT_BRAND.accentColor;

  return (
    <div className="bg-[#FFFFFF] border border-[#E2E6EC] rounded-2xl p-5 sm:p-6 simulator-shadow">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 pb-4 mb-4 border-b border-[#F0F2F5]">
        <div className="flex items-start justify-between gap-4 shrink-0">
          <div className="text-left">
            <h2 className="font-display text-base font-semibold text-[#0E1116] tracking-tight leading-snug">
              Try Your Brand Live
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5 leading-snug">
              Syncs instantly to the active phone below
            </p>
          </div>

          <button
            type="button"
            onClick={onReset}
            disabled={isDefaultState}
            className="lg:hidden inline-flex items-center gap-1.5 h-8 px-2.5 text-xs font-medium text-[#4B5563] hover:text-[#0E1116] hover:bg-[#F3F5F8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="grid grid-cols-2 sm:grid-cols-4 lg:flex items-center gap-1 p-1 bg-[#F2F4F7] rounded-xl w-full lg:w-auto"
            role="group"
            aria-label="Game style presets"
          >
            {SHOWCASE_GAMES.map((game) => {
              const isActive = activeGameId === game.id;
              return (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => onSelectGamePreset(game)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] lg:min-h-0 lg:h-8 px-2.5 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E1116] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#0E1116] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#0E1116]'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0 border border-black/10"
                    style={{ backgroundColor: game.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{game.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onReset}
            disabled={isDefaultState}
            className="hidden lg:inline-flex items-center gap-1.5 h-8 px-2.5 text-xs font-medium text-[#4B5563] hover:text-[#0E1116] hover:bg-[#F3F5F8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Responsive Brand Customization Inputs (1+2 on mobile, single row on desktop) */}
      <div className="grid grid-cols-2 sm:grid-cols-12 gap-3.5">
        <div className="col-span-2 sm:col-span-5">
          <label
            htmlFor="brand-name-input"
            className="block text-xs font-medium text-[#374151] mb-1.5"
          >
            Brand Name
          </label>
          <input
            id="brand-name-input"
            type="text"
            value={brand.brandName}
            maxLength={32}
            onChange={(e) => onUpdateBrand({ brandName: e.target.value })}
            placeholder="e.g. Northwind Studio"
            className="w-full h-11 min-h-[44px] px-3 text-sm text-[#0E1116] bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg placeholder:text-[#9CA3AF] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors"
          />
        </div>

        <div className="col-span-1 sm:col-span-4">
          <label
            htmlFor="coupon-code-input"
            className="block text-xs font-medium text-[#374151] mb-1.5"
          >
            Discount Code
          </label>
          <input
            id="coupon-code-input"
            type="text"
            value={brand.couponCode}
            maxLength={20}
            onChange={(e) => onUpdateBrand({ couponCode: e.target.value.toUpperCase() })}
            placeholder="SAVE20"
            className="w-full h-11 min-h-[44px] px-3 text-sm font-mono font-medium tracking-wide text-[#0E1116] uppercase bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg placeholder:text-[#9CA3AF] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors"
          />
        </div>

        <div className="col-span-1 sm:col-span-3">
          <label
            htmlFor="brand-color-picker"
            className="block text-xs font-medium text-[#374151] mb-1.5"
          >
            Brand Color
          </label>
          <div className="flex items-center h-11 min-h-[44px] px-2 gap-2 bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg focus-within:bg-[#FFFFFF] focus-within:border-[#0E1116] transition-colors">
            <input
              id="brand-color-picker"
              type="color"
              value={normalizeHex(brand.accentColor)}
              onChange={(e) => onUpdateBrand({ accentColor: normalizeHex(e.target.value) })}
              aria-label="Pick brand accent color"
              className="w-7 h-7 p-0 border-0 bg-transparent rounded-md cursor-pointer shrink-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border [&::-webkit-color-swatch]:border-black/15 [&::-moz-color-swatch]:rounded-md [&::-moz-color-swatch]:border [&::-moz-color-swatch]:border-black/15"
            />
            <input
              type="text"
              value={hexDraft}
              maxLength={7}
              onChange={(e) => handleHexChange(e.target.value)}
              onBlur={handleHexBlur}
              aria-label="Brand accent color hex value"
              className="w-full min-w-0 bg-transparent text-xs font-mono font-medium text-[#0E1116] uppercase focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
