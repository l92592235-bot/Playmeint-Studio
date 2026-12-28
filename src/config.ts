export type SectorTheme = 'honey' | 'cafe' | 'chocolate' | 'perfume';

export interface BrandConfig {
  brandName: string;
  couponCode: string;
  accentColor: string;
}

export interface ShowcaseGame {
  id: SectorTheme;
  title: string;
  shortLabel: string;
  description: string;
  brandName: string;
  couponCode: string;
  accentColor: string;
  gameUrl: string;
}

export const CONTACT_EMAIL = 'enjezig81@gmail.com';
export const BRAND_LOGO_PATH = '/assets/aistudio/image_aec9fb5a_e8a07b60.jpg';

export const SHOWCASE_GAMES: ShowcaseGame[] = [
  {
    id: 'honey',
    title: 'Honey & Nature',
    shortLabel: 'Honey & Nature',
    description: 'Catch golden drops & honey jars to unlock a natural reward.',
    brandName: 'Manuka Harvest',
    couponCode: 'HONEY15',
    accentColor: '#B47B00',
    gameUrl: 'https://manuka-harvest.netlify.app/',
  },
  {
    id: 'cafe',
    title: 'Cafe & Burger Dash',
    shortLabel: 'Cafe & Burger Dash',
    description: 'Fast-paced rush built for specialty cafes and quick-service brands.',
    brandName: 'Roast & Ritual',
    couponCode: 'COFFEE20',
    accentColor: '#9A582F',
    gameUrl: 'https://brew-and-dash.vercel.app/',
  },
  {
    id: 'chocolate',
    title: 'Luxury Chocolate & Gifts',
    shortLabel: 'Chocolate & Gifts',
    description: 'Refined gift-box gameplay tailored for chocolatiers and boutiques.',
    brandName: 'Velvet Cacao',
    couponCode: 'SWEET15',
    accentColor: '#5C2C16',
    gameUrl: 'https://velvet-cacao-game.vercel.app/',
  },
  {
    id: 'perfume',
    title: "L'Essence de NAJDEER",
    shortLabel: 'Luxury Perfume',
    description: 'Signature fragrance gameplay crafted for luxury oud and perfume houses.',
    brandName: 'NAJDEER',
    couponCode: 'NAJDEER15',
    accentColor: '#3D2E22',
    gameUrl: 'https://najdeer-l-essence.vercel.app/',
  },
];

export const DEFAULT_ACTIVE_GAME_ID: SectorTheme = 'cafe';

export const DEFAULT_GAME =
  SHOWCASE_GAMES.find((g) => g.id === DEFAULT_ACTIVE_GAME_ID) ?? SHOWCASE_GAMES[1];

export const DEFAULT_BRAND: BrandConfig = {
  brandName: DEFAULT_GAME.brandName,
  couponCode: DEFAULT_GAME.couponCode,
  accentColor: DEFAULT_GAME.accentColor,
};

export function buildGameUrlWithParams(gameUrl: string, brand: BrandConfig): string {
  const baseUrl = gameUrl.replace(/\/?$/, '/');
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
