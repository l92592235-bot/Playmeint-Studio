const HEX_COLOR_RE = /^#([0-9a-fA-F]{6})$/;
const SHORT_HEX_RE = /^#([0-9a-fA-F]{3})$/;

export function normalizeHex(input: string, fallback = '#1D4ED8'): string {
  const value = input.trim();
  if (HEX_COLOR_RE.test(value)) {
    return value.toUpperCase();
  }
  const shortMatch = value.match(SHORT_HEX_RE);
  if (shortMatch) {
    const [r, g, b] = shortMatch[1].split('');
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(value)) {
    return `#${value.toUpperCase()}`;
  }
  return fallback;
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function channelToLinear(c: number): number {
  const srgb = c / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
}

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b);
}

export function getContrastTextColor(hex: string): '#FFFFFF' | '#0E1116' {
  const luminance = getRelativeLuminance(hex);
  return luminance > 0.42 ? '#0E1116' : '#FFFFFF';
}

export function mixWithWhite(hex: string, ratio: number): string {
  const { r, g, b } = hexToRgb(hex);
  const clamped = Math.max(0, Math.min(1, ratio));
  const nr = Math.round(r + (255 - r) * clamped);
  const ng = Math.round(g + (255 - g) * clamped);
  const nb = Math.round(b + (255 - b) * clamped);
  return `rgb(${nr}, ${ng}, ${nb})`;
}

export function rgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
