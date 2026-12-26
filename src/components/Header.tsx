import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_PATH } from '../config';
import { getContrastTextColor } from '../utils/color';

interface HeaderProps {
  accentColor: string;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { href: '#demo', label: 'Live Demo' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#use-cases', label: 'Use Cases' },
  { href: '#faq', label: 'FAQ' },
];

export function Header({ accentColor, onOpenInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const accentInk = getContrastTextColor(accentColor);

  return (
    <header className="sticky top-0 z-40 bg-[#F6F7F9]/90 backdrop-blur-md border-b border-[#E2E6EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#demo"
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#0E1116] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E1116] rounded-sm"
        >
          <img
            src={BRAND_LOGO_PATH}
            alt="Playmint Studio"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-lg object-cover shrink-0 shadow-sm"
          />
          <span>Playmint</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0E1116] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#C8CFD8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E1116] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            style={{ backgroundColor: accentColor, color: accentInk }}
            className="hidden sm:inline-flex items-center justify-center h-10 px-4 text-sm font-semibold rounded-lg transition-all duration-150 hover:opacity-90 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
          >
            Get This Game
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0E1116] hover:bg-[#E8ECF1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E6EC] bg-[#FFFFFF] px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-[#374151] hover:text-[#0E1116] border-b border-[#F1F3F6] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              style={{ backgroundColor: accentColor, color: accentInk }}
              className="mt-3 w-full h-11 px-4 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer"
            >
              Get This Game
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
