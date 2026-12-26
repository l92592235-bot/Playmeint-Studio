export type SectorTheme = 'honey' | 'cafe' | 'chocolate' | 'fashion';

export interface BrandConfig {
  brandName: string;
  couponCode: string;
  accentColor: string;
  sector: SectorTheme;
  gameUrl: string;
  presetId?: string;
}

export interface BrandPreset {
  id: string;
  label: string;
  brandName: string;
  couponCode: string;
  accentColor: string;
  sector: SectorTheme;
  gameUrl: string;
}

export const CONTACT_EMAIL = 'enjezig81@gmail.com';
export const BRAND_LOGO_PATH = '/assets/aistudio/image_aec9fb5a_e8a07b60.jpg';

export const BRAND_PRESETS: BrandPreset[] = [
  {
    id: 'honey',
    label: 'Organic Honey',
    brandName: 'Manuka Harvest',
    couponCode: 'HONEY15',
    accentColor: '#B47B00',
    sector: 'honey',
    gameUrl: 'https://manuka-harvest.netlify.app/',
  },
  {
    id: 'cafe',
    label: 'Specialty Cafe & Burger',
    brandName: 'Roast & Ritual',
    couponCode: 'COFFEE20',
    accentColor: '#9A582F',
    sector: 'cafe',
    gameUrl: 'https://brew-and-dash.vercel.app/',
  },
  {
    id: 'chocolate',
    label: 'Chocolate & Gifts',
    brandName: 'Velvet Cacao',
    couponCode: 'SWEET15',
    accentColor: '#5C2C16',
    sector: 'chocolate',
    gameUrl: 'https://velvet-cacao-game.vercel.app/',
  },
  {
    id: 'fashion',
    label: 'Abayas & Luxury Fashion',
    brandName: 'Noor Couture',
    couponCode: 'ABAYA20',
    accentColor: '#1E1B18',
    sector: 'fashion',
    gameUrl: 'https://velvet-cacao-game.vercel.app/',
  },
];

export const DEFAULT_BRAND: BrandConfig = {
  brandName: BRAND_PRESETS[0].brandName,
  couponCode: BRAND_PRESETS[0].couponCode,
  accentColor: BRAND_PRESETS[0].accentColor,
  sector: BRAND_PRESETS[0].sector,
  gameUrl: BRAND_PRESETS[0].gameUrl,
  presetId: BRAND_PRESETS[0].id,
};

export function buildGameUrlWithParams(brand: BrandConfig): string {
  const baseUrl = brand.gameUrl.replace(/\/?$/, '/');
  const query = `brand=${encodeURIComponent(brand.brandName)}&coupon=${encodeURIComponent(
    brand.couponCode
  )}&color=${encodeURIComponent(brand.accentColor)}`;
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}${query}`;
}

export function getGameTargetOrigin(gameUrl: string): string {
  try {
    return new URL(gameUrl).origin;
  } catch {
    return '*';
  }
}
