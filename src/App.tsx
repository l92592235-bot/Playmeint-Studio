import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, Mail } from 'lucide-react';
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
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticClearTimerRef = useRef<number | null>(null);
  const didMountRef = useRef(false);

  const activeIndex = Math.max(
    0,
    SHOWCASE_GAMES.findIndex((g) => g.id === activeGameId)
  );

  // Align carousel on mobile (< md) to the active phone without scrolling the whole page vertically
  const scrollCarouselToIndex = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    const el = carouselRef.current;
    if (!el || window.innerWidth >= 768) return;
    const targetLeft = index * el.clientWidth;
    if (Math.abs(el.scrollLeft - targetLeft) < 2) return;

    isProgrammaticScrollRef.current = true;
    el.scrollTo({ left: targetLeft, behavior });

    if (programmaticClearTimerRef.current) {
      window.clearTimeout(programmaticClearTimerRef.current);
    }
    programmaticClearTimerRef.current = window.setTimeout(
      () => {
        isProgrammaticScrollRef.current = false;
      },
      behavior === 'smooth' ? 450 : 60
    );
  }, []);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      scrollCarouselToIndex(activeIndex, 'auto');
      return;
    }
    scrollCarouselToIndex(activeIndex, 'smooth');
  }, [activeIndex, scrollCarouselToIndex]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (programmaticClearTimerRef.current) window.clearTimeout(programmaticClearTimerRef.current);
    };
  }, []);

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

  const handleCarouselScroll = useCallback(() => {
    if (window.innerWidth >= 768 || isProgrammaticScrollRef.current) return;
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);

    scrollTimerRef.current = window.setTimeout(() => {
      const el = carouselRef.current;
      if (!el || el.clientWidth <= 0) return;
      const idx = Math.max(
        0,
        Math.min(SHOWCASE_GAMES.length - 1, Math.round(el.scrollLeft / el.clientWidth))
      );
      const nextGame = SHOWCASE_GAMES[idx];
      if (nextGame && nextGame.id !== activeGameId) {
        handleActivatePhone(nextGame);
      }
    }, 120);
  }, [activeGameId, handleActivatePhone]);

  const handleStepGame = useCallback(
    (delta: number) => {
      const nextIdx = Math.max(0, Math.min(SHOWCASE_GAMES.length - 1, activeIndex + delta));
      const nextGame = SHOWCASE_GAMES[nextIdx];
      if (nextGame) {
        handleActivatePhone(nextGame);
      }
    },
    [activeIndex, handleActivatePhone]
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
        {/* Hero & Live 4-Phone Showcase */}
        <section id="demo" className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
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
          <div className="max-w-[1120px] mx-auto mt-10">
            <BrandSimulator
              brand={brand}
              activeGameId={activeGameId}
              onSelectGamePreset={handleSelectGamePreset}
              onUpdateBrand={handleUpdateBrand}
              onReset={handleReset}
            />
          </div>

          {/* Mobile Single-Phone Focus Carousel (< md), Tablet 2x2 (md), Desktop 4-Column Row (lg+) */}
          <div className="mt-8 md:mt-12">
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-8 lg:gap-5 xl:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-0 md:mx-0 md:px-0 items-start"
            >
              {SHOWCASE_GAMES.map((game) => (
                <div
                  key={game.id}
                  className="snap-center shrink-0 w-full px-5 md:w-full md:px-0 flex justify-center"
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

            {/* Mobile Carousel Controls: Previous / Dots / Next */}
            <div className="mt-5 md:hidden flex items-center justify-between gap-3 max-w-[352px] mx-auto">
              <button
                type="button"
                onClick={() => handleStepGame(-1)}
                disabled={activeIndex === 0}
                aria-label="Previous game"
                className="min-h-[44px] px-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE1E8] text-xs font-semibold text-[#0E1116] inline-flex items-center gap-1 transition-colors hover:bg-[#F3F5F8] disabled:opacity-35 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Select game preview">
                {SHOWCASE_GAMES.map((game, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={game.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`Show ${game.title}`}
                      onClick={() => handleActivatePhone(game)}
                      style={isSelected ? { backgroundColor: brand.accentColor } : undefined}
                      className={`h-2.5 rounded-full transition-all duration-150 cursor-pointer ${
                        isSelected ? 'w-6' : 'w-2.5 bg-[#CBD2DC] hover:bg-[#9CA6B5]'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleStepGame(1)}
                disabled={activeIndex === SHOWCASE_GAMES.length - 1}
                aria-label="Next game"
                className="min-h-[44px] px-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE1E8] text-xs font-semibold text-[#0E1116] inline-flex items-center gap-1 transition-colors hover:bg-[#F3F5F8] disabled:opacity-35 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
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
