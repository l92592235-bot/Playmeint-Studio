import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { BRAND_PRESETS, DEFAULT_BRAND, type BrandConfig, type BrandPreset } from '../config';
import { normalizeHex } from '../utils/color';

interface BrandSimulatorProps {
  brand: BrandConfig;
  onSelectPreset: (preset: BrandPreset) => void;
  onUpdateBrand: (partial: Partial<BrandConfig>) => void;
  onReset: () => void;
}

export function BrandSimulator({
  brand,
  onSelectPreset,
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
      onUpdateBrand({ accentColor: normalized, presetId: undefined });
    }
  };

  const handleHexBlur = () => {
    const normalized = normalizeHex(hexDraft, brand.accentColor);
    setHexDraft(normalized);
    if (normalized !== brand.accentColor) {
      onUpdateBrand({ accentColor: normalized, presetId: undefined });
    }
  };

  const isDefaultState =
    brand.brandName === DEFAULT_BRAND.brandName &&
    brand.couponCode === DEFAULT_BRAND.couponCode &&
    brand.accentColor === DEFAULT_BRAND.accentColor &&
    brand.sector === DEFAULT_BRAND.sector &&
    brand.gameUrl === DEFAULT_BRAND.gameUrl;

  return (
    <div className="bg-[#FFFFFF] border border-[#E2E6EC] rounded-2xl p-5 sm:p-6 simulator-shadow">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="font-display text-base font-semibold text-[#0E1116] tracking-tight">
            Try Your Brand Live
          </h2>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Changes sync immediately to the phone preview
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          disabled={isDefaultState}
          className="inline-flex items-center gap-1.5 h-8 px-2.5 text-xs font-medium text-[#4B5563] hover:text-[#0E1116] hover:bg-[#F3F5F8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Instant Sector Preset Buttons */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-1 bg-[#F2F4F7] rounded-xl mb-5"
        role="group"
        aria-label="Sector presets"
      >
        {BRAND_PRESETS.map((preset) => {
          const isActive = brand.presetId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              aria-pressed={isActive}
              className={`min-h-[42px] px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E1116] ${
                isActive
                  ? 'bg-[#FFFFFF] text-[#0E1116] shadow-sm'
                  : 'text-[#4B5563] hover:text-[#0E1116]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/10"
                style={{ backgroundColor: preset.accentColor }}
                aria-hidden="true"
              />
              <span className="truncate">{preset.label}</span>
            </button>
          );
        })}
      </div>

      {/* Custom Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        <div className="sm:col-span-5">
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
            onChange={(e) => onUpdateBrand({ brandName: e.target.value, presetId: undefined })}
            placeholder="e.g. Northwind Studio"
            className="w-full h-11 px-3 text-sm text-[#0E1116] bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg placeholder:text-[#9CA3AF] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors"
          />
        </div>

        <div className="sm:col-span-4">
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
            onChange={(e) =>
              onUpdateBrand({ couponCode: e.target.value.toUpperCase(), presetId: undefined })
            }
            placeholder="SAVE20"
            className="w-full h-11 px-3 text-sm font-mono font-medium tracking-wide text-[#0E1116] uppercase bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg placeholder:text-[#9CA3AF] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors"
          />
        </div>

        <div className="sm:col-span-3">
          <label
            htmlFor="brand-color-picker"
            className="block text-xs font-medium text-[#374151] mb-1.5"
          >
            Brand Color
          </label>
          <div className="flex items-center h-11 px-2 gap-2 bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg focus-within:bg-[#FFFFFF] focus-within:border-[#0E1116] transition-colors">
            <input
              id="brand-color-picker"
              type="color"
              value={normalizeHex(brand.accentColor)}
              onChange={(e) =>
                onUpdateBrand({
                  accentColor: normalizeHex(e.target.value),
                  presetId: undefined,
                })
              }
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
