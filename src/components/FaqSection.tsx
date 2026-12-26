import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'Where can we embed the finished mini-game?',
    a: 'Every game is delivered as a lightweight HTML5 build with a single iframe snippet and direct shareable link. Drop it into Shopify, WooCommerce, Webflow, WordPress, email campaigns, or QR codes on packaging and table tents.',
  },
  {
    q: 'What does the 24-hour customization include?',
    a: 'We apply your logo, color palette, typography, reward artwork, and custom discount code or redemption URL. You receive a live preview link for review before publishing.',
  },
  {
    q: 'Can marketing agencies resell these to clients?',
    a: 'Yes. The game ships 100% white-label with zero Playmint branding, so agencies can pitch, host, and bill campaigns directly under their own client accounts.',
  },
  {
    q: 'Does it work smoothly on mobile browsers without an app download?',
    a: 'Yes. Builds stay under 400 KB and run at 60fps on iOS Safari, Android Chrome, and in-app browsers inside Instagram, TikTok, and Meta ad placements.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 border-t border-[#E2E6EC]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1116] text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
            Practical details for store owners, retail teams, and marketing agencies launching branded games.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#E2E6EC] border-t border-b border-[#E2E6EC]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116] rounded-sm"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#0E1116] group-hover:opacity-75 transition-opacity">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6B7280] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-[#4B5563] max-w-[66ch]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
