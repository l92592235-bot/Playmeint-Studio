import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import {
  BRAND_LOGO_PATH,
  CONTACT_EMAIL,
  DEFAULT_ACTIVE_GAME_ID,
  DEFAULT_BRAND,
  SHOWCASE_GAMES,
  type BrandConfig,
  type SectorTheme,
  type ShowcaseGame,
} from './config';
import { BrandSimulator } from './components/BrandSimulator';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { InquiryModal } from './components/InquiryModal';
import { PhoneMockup } from './components/PhoneMockup';
import { getContrastTextColor } from './utils/color';

const PROOF_METRICS = [
  { value: '3.4×', label: 'Longer on-site session dwell time' },
  { value: '38%', label: 'Average coupon redemption rate' },
  { value: '24 hrs', label: 'White-label delivery turnaround' },
  { value: '< 400 KB', label: 'Instant mobile browser load weight' },
];

const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Send Your Brand Kit',
    body: 'Share your logo, brand color, and discount code offer—or pick the exact setup you previewed above.',
  },
  {
    number: '02.',
    title: 'We Reskin & Tune',
    body: 'Our team customizes visuals, reward pacing, mobile touch controls, and checkout CTA within 24 hours.',
  },
  {
    number: '03.',
    title: 'Embed & Convert',
    body: 'Paste a single iframe snippet onto Shopify, Webflow, or campaign landing pages and launch QR codes in-store.',
  },
];

const USE_CASES = [
  {
    audience: 'E-Commerce Stores',
    headline: 'Replace pop-up fatigue with a reward shoppers earn',
    description:
      'Swap generic spin-to-win modals for a 15-second arcade round that holds attention and improves first-order coupon use across product drops and seasonal sales.',
  },
  {
    audience: 'Cafes, Honey & Specialty Retail',
    headline: 'Turn counter waits and packaging into repeat visits',
    description:
      'Print a QR code on coffee sleeves, jars, or receipts. Guests play on their phone without downloading an app and walk away with a code for their next visit.',
  },
  {
    audience: 'Marketing Agencies',
    headline: 'Deliver white-label interactive ads under your own brand',
    description:
      'Pitch clients a custom playable experience without managing game developers or hosting pipelines. Ship fast, bill cleanly, and reuse across campaigns.',
  },
];

export default function App() {
  const [brand, setBrand] = useState<BrandConfig>(DEFAULT_BRAND);
  const [activeGameId, setActiveGameId] = useState<SectorTheme>(DEFAULT_ACTIVE_GAME_ID);
  const [isBrandCustomized, setIsBrandCustomized] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const phoneSlotRefs = useRef<Partial<Record<SectorTheme, HTMLDivElement | null>>>({});
  const didMountRef = useRef(false);

  // Keep the active phone centered cleanly inside the horizontal mobile carousel (< md)
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (window.innerWidth >= 768) return;
    const node = phoneSlotRefs.current[activeGameId];
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeGameId]);

  const accentInk = getContrastTextColor(brand.accentColor);

  // Clicking a preset in the simulator bar switches active phone to its original game untouched
  const handleSelectGamePreset = useCallback((game: ShowcaseGame) => {
    setActiveGameId(game.id);
    setBrand({
      brandName: game.brandName,
      couponCode: game.couponCode,
      accentColor: game.accentColor,
    });
    setIsBrandCustomized(false);
  }, []);

  // Clicking "Play Live" directly on a phone switches ONLY the active iframe
  const handleActivatePhone = useCallback(
    (game: ShowcaseGame) => {
      setActiveGameId(game.id);
      if (!isBrandCustomized) {
        setBrand({
          brandName: game.brandName,
          couponCode: game.couponCode,
          accentColor: game.accentColor,
        });
      }
    },
    [isBrandCustomized]
  );

  const handleUpdateBrand = useCallback((partial: Partial<BrandConfig>) => {
    setIsBrandCustomized(true);
    setBrand((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleReset = useCallback(() => {
    setActiveGameId(DEFAULT_ACTIVE_GAME_ID);
    setBrand(DEFAULT_BRAND);
    setIsBrandCustomized(false);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#0E1116] flex flex-col">
      <Header accentColor={brand.accentColor} onOpenInquiry={() => setModalOpen(true)} />

      <main className="flex-1">
        {/* Hero & Live 3-Phone Showcase */}
        <section id="demo" className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
          {/* Centered High-Converting Pitch */}
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <p className="text-xs sm:text-sm font-medium text-[#4B5563] mb-3.5">
              White-label HTML5 advergames <span aria-hidden="true">·</span> 24-hour turnaround
            </p>

            <h1 className="font-display font-bold text-[#0E1116] tracking-[-0.03em] leading-[1.06] text-[clamp(2.1rem,4vw,3.35rem)] text-balance">
              Turn Players Into Paying Customers with Custom Branded Mini-Games
            </h1>

            <p className="mt-4 text-base sm:text-[17px] leading-[1.6] text-[#4B5563] max-w-[58ch]">
              Boost customer engagement, dwell time, and coupon conversions with a white-label HTML5 game tailored to your brand in 24 hours.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                style={{ backgroundColor: brand.accentColor, color: accentInk }}
                className="h-12 px-6 rounded-xl text-sm sm:text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 hover:opacity-90 active:scale-[0.98] shadow-sm cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
              >
                Get This Game For Your Brand
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="h-12 px-5 rounded-xl text-sm font-semibold text-[#0E1116] bg-[#FFFFFF] border border-[#D8DDE5] hover:bg-[#F3F5F8] hover:border-[#C5CCD6] transition-all duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
              >
                <Mail className="w-4 h-4 text-[#4B5563]" />
                Contact via Email
              </a>
            </div>
          </div>

          {/* Horizontal Live Brand Simulator Bar */}
          <div className="max-w-[1040px] mx-auto mt-10">
            <BrandSimulator
              brand={brand}
              activeGameId={activeGameId}
              onSelectGamePreset={handleSelectGamePreset}
              onUpdateBrand={handleUpdateBrand}
              onReset={handleReset}
            />
          </div>

          {/* Three Side-by-Side Smartphone Mockups (1 Active Iframe at a Time) */}
          <div className="mt-10 md:mt-12">
            <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-5 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-5 pb-3 -mx-5 md:mx-0 md:px-0 md:pb-0 items-start">
              {SHOWCASE_GAMES.map((game) => (
                <div
                  key={game.id}
                  ref={(node) => {
                    phoneSlotRefs.current[game.id] = node;
                  }}
                  className="snap-center shrink-0 w-[82vw] max-w-[310px] md:w-full md:max-w-none flex justify-center"
                >
                  <PhoneMockup
                    game={game}
                    brand={brand}
                    isActive={activeGameId === game.id}
                    isBrandCustomized={isBrandCustomized}
                    onActivate={handleActivatePhone}
                  />
                </div>
              ))}
            </div>

            <p className="mt-3 text-center text-xs text-[#6B7280] md:hidden">
              Swipe to browse all 3 game styles · Only one game runs at a time
            </p>
          </div>
        </section>

        {/* Full-Width Proof Strip */}
        <section aria-label="Typical campaign benchmarks" className="border-y border-[#E2E6EC] bg-[#FFFFFF]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-8 text-center">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col items-center">
                <span className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1116] tabular-nums">
                  {metric.value}
                </span>
                <span className="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-snug max-w-[22ch]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1116]">
              From brand brief to live campaign in one day
            </h2>
            <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
              No internal engineering sprint or app-store review required. Everything ships ready to embed anywhere your customers already tap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#E2E6EC]">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col">
                <span className="font-mono text-sm font-semibold text-[#6B7280] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#0E1116] tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] max-w-[38ch]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases (Asymmetric Editorial Bento) */}
        <section id="use-cases" className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <article className="lg:col-span-7 bg-[#0E1116] text-[#FFFFFF] rounded-2xl p-8 sm:p-10 flex flex-col justify-between min-h-[260px]">
              <div>
                <p className="text-xs font-medium text-[#A3ABB8] mb-3">{USE_CASES[0].audience}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight max-w-[20ch]">
                  {USE_CASES[0].headline}
                </h3>
              </div>
              <p className="mt-6 text-sm sm:text-[15px] leading-relaxed text-[#C5CCD6] max-w-[56ch]">
                {USE_CASES[0].description}
              </p>
            </article>

            <div className="lg:col-span-5 flex flex-col gap-5">
              {USE_CASES.slice(1).map((item) => (
                <article
                  key={item.audience}
                  className="flex-1 bg-[#FFFFFF] border border-[#E2E6EC] rounded-2xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-medium text-[#6B7280] mb-2">{item.audience}</p>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#0E1116]">
                      {item.headline}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FaqSection />

        {/* Closing Conversion Band */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-20">
          <div className="bg-[#FFFFFF] border border-[#E2E6EC] rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1116]">
                Ready to ship {brand.brandName.trim() ? `${brand.brandName.trim()}’s` : 'your'} custom mini-game?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Send us your logo and offer code. Your white-label HTML5 game link and embed snippet are delivered within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                style={{ backgroundColor: brand.accentColor, color: accentInk }}
                className="h-12 px-6 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
              >
                Get This Game For Your Brand
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="h-12 px-4 rounded-xl text-sm font-medium border border-[#D8DDE5] bg-[#FAFBFD] text-[#0E1116] hover:bg-[#F1F3F6] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {emailCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {emailCopied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E6EC] bg-[#F6F7F9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_LOGO_PATH}
              alt="Playmint Studio"
              referrerPolicy="no-referrer"
              className="w-6 h-6 rounded-md object-cover shrink-0"
            />
            <span className="font-display text-sm font-bold text-[#0E1116]">Playmint</span>
            <span aria-hidden="true">·</span>
            <span>Custom HTML5 advergames for brands and agencies</span>
          </div>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-[#374151] hover:text-[#0E1116] transition-colors inline-flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            Contact Sales
          </a>
        </div>
      </footer>

      <InquiryModal
        open={modalOpen}
        brand={brand}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
