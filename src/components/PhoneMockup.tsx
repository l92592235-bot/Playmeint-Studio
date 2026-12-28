import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Coffee, Droplet, Gem, Gift, Play } from 'lucide-react';
import {
  getGameTargetOrigin,
  type BrandConfig,
  type SectorTheme,
  type ShowcaseGame,
} from '../config';
import { getContrastTextColor, mixWithWhite, rgba } from '../utils/color';

interface PhoneMockupProps {
  game: ShowcaseGame;
  brand: BrandConfig;
  isActive: boolean;
  isBrandCustomized: boolean;
  onActivate: (game: ShowcaseGame) => void;
}

function SectorMotif({ sector, color }: { sector: SectorTheme; color: string }) {
  if (sector === 'honey') {
    return (
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm"
        style={{ backgroundColor: color, color: getContrastTextColor(color) }}
      >
        <Droplet className="w-8 h-8" strokeWidth={1.8} />
      </div>
    );
  }
  if (sector === 'cafe') {
    return (
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm"
        style={{ backgroundColor: color, color: getContrastTextColor(color) }}
      >
        <Coffee className="w-8 h-8" strokeWidth={1.8} />
      </div>
    );
  }
  if (sector === 'perfume') {
    return (
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm"
        style={{ backgroundColor: color, color: getContrastTextColor(color) }}
      >
        <Gem className="w-8 h-8" strokeWidth={1.7} />
      </div>
    );
  }
  return (
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm"
      style={{ backgroundColor: color, color: getContrastTextColor(color) }}
    >
      <Gift className="w-8 h-8" strokeWidth={1.8} />
    </div>
  );
}

const VIRTUAL_PHONE_WIDTH = 390;

export const PhoneMockup = memo(function PhoneMockup({
  game,
  brand,
  isActive,
  isBrandCustomized,
  onActivate,
}: PhoneMockupProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const targetOrigin = useMemo(() => getGameTargetOrigin(game.gameUrl), [game.gameUrl]);
  const [loading, setLoading] = useState<boolean>(true);
  const [iframeReady, setIframeReady] = useState<boolean>(false);
  const [screenSize, setScreenSize] = useState<{ width: number; height: number }>({
    width: 300,
    height: 620,
  });

  // Measure the real rendered inner screen so the iframe always sees a native 390px mobile viewport
  useEffect(() => {
    const node = screenRef.current;
    if (!node) return;

    const measure = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setScreenSize({ width: rect.width, height: rect.height });
      }
    };

    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scale = screenSize.width > 0 ? Math.min(1, screenSize.width / VIRTUAL_PHONE_WIDTH) : 1;
  const virtualWidth = VIRTUAL_PHONE_WIDTH;
  const virtualHeight = Math.round(screenSize.height / scale);

  // Reset loading state cleanly whenever this phone becomes active
  useEffect(() => {
    if (!isActive) {
      setIframeReady(false);
      return;
    }
    setLoading(true);
    setIframeReady(false);
  }, [isActive]);

  // Safety fallback so loading overlay never blocks input
  useEffect(() => {
    if (!isActive || !loading) return;
    const timer = window.setTimeout(() => {
      setLoading(false);
      setIframeReady(true);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [isActive, loading]);

  // Send live branding ONLY when the visitor actually customizes inputs —
  // never reload the iframe src so gameplay stays silky-smooth at 60fps and
  // each game preserves its original design and state untouched by default.
  const sendBrandMessage = useCallback(() => {
    if (!isActive || !isBrandCustomized) return;
    const win = iframeRef.current?.contentWindow;
    if (!win) return;

    win.postMessage(
      {
        type: 'UPDATE_BRAND',
        brandName: brand.brandName,
        couponCode: brand.couponCode,
        accentColor: brand.accentColor,
      },
      targetOrigin
    );
  }, [brand.accentColor, brand.brandName, brand.couponCode, isActive, isBrandCustomized, targetOrigin]);

  useEffect(() => {
    if (iframeReady) {
      sendBrandMessage();
    }
  }, [iframeReady, sendBrandMessage]);

  const handleIframeLoad = useCallback(() => {
    setLoading(false);
    setIframeReady(true);
    if (isBrandCustomized) {
      const win = iframeRef.current?.contentWindow;
      win?.postMessage(
        {
          type: 'UPDATE_BRAND',
          brandName: brand.brandName,
          couponCode: brand.couponCode,
          accentColor: brand.accentColor,
        },
        targetOrigin
      );
    }
  }, [brand.accentColor, brand.brandName, brand.couponCode, isBrandCustomized, targetOrigin]);

  // Show the game's original identity unless the user actively customized the simulator
  const displayBrand: BrandConfig = isBrandCustomized
    ? brand
    : {
        brandName: game.brandName,
        couponCode: game.couponCode,
        accentColor: game.accentColor,
      };

  const accent = displayBrand.accentColor;
  const accentInk = getContrastTextColor(accent);

  return (
    <div className="relative flex flex-col items-center w-full">
      {/* Sleek Borderless Smartphone Frame */}
      <div className="relative z-10 w-full max-w-[min(352px,calc(100vw-40px))] md:max-w-[320px] lg:max-w-[300px]">
        {/* Side hardware buttons */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[2.5px] top-[96px] w-[3px] h-6 rounded-l-sm bg-[#272B33]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[2.5px] top-[136px] w-[3px] h-11 rounded-l-sm bg-[#272B33]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[2.5px] top-[188px] w-[3px] h-11 rounded-l-sm bg-[#272B33]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -right-[2.5px] top-[144px] w-[3px] h-14 rounded-r-sm bg-[#272B33]"
        />

        {/* Hardware-accelerated frame shell — avoids blur compositing lag over live canvas games */}
        <div
          className={`relative rounded-[40px] p-[7px] isolate transition-shadow duration-150 ${
            isActive
              ? 'bg-[#151921] shadow-[0_28px_56px_-22px_rgba(14,17,22,0.34)] ring-1 ring-black/15'
              : 'bg-[#1F242D] shadow-[0_18px_36px_-24px_rgba(14,17,22,0.22)]'
          }`}
        >
          {/* Inner Display Screen */}
          <div className="relative w-full aspect-[390/700] md:aspect-[390/810] rounded-[33px] overflow-hidden bg-[#0E1116] flex flex-col transform-gpu">
            {/* Slim Top Safe-Area so original game UI is never obstructed */}
            <div
              aria-hidden="true"
              className="shrink-0 h-[22px] w-full bg-[#0E1116] flex items-center justify-center"
            >
              <div className="w-[66px] h-[14px] rounded-full bg-[#050608] flex items-center justify-end pr-1.5 border border-white/[0.06]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1C222D] ring-1 ring-white/10" />
              </div>
            </div>

            {/* Active Phone: Native 390px Scaled Live Game | Inactive Phones: Lightweight Preview Card */}
            <div
              ref={screenRef}
              className="relative flex-1 w-full min-h-0 overflow-hidden bg-[#0E1116] overscroll-contain"
            >
              {isActive ? (
                <>
                  <iframe
                    ref={iframeRef}
                    src={game.gameUrl}
                    title={`${game.title} live game`}
                    onLoad={handleIframeLoad}
                    loading="eager"
                    allow="autoplay; fullscreen; clipboard-write; gamepad; accelerometer; gyroscope"
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{
                      width: `${virtualWidth}px`,
                      height: `${virtualHeight}px`,
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                    }}
                    className="absolute top-0 left-0 block border-0 bg-[#0E1116] will-change-transform"
                  />

                  <div
                    aria-hidden={!loading}
                    className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#F6F7F9] transition-opacity duration-200 ${
                      loading ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-full border-2 border-[#D8DDE5] animate-spin"
                      style={{ borderTopColor: accent }}
                    />
                    <span className="text-xs font-medium text-[#4B5563]">
                      Loading {game.title}...
                    </span>
                  </div>
                </>
              ) : (
                <div
                  className="w-full h-full flex flex-col items-center justify-between px-5 py-7 text-center relative overflow-hidden"
                  style={{
                    background: `linear-gradient(180deg, ${mixWithWhite(accent, 0.93)} 0%, ${mixWithWhite(
                      accent,
                      0.83
                    )} 100%)`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-35"
                    style={{
                      backgroundImage: `radial-gradient(${rgba(accent, 0.25)} 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }}
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    <span className="text-[11px] font-medium text-[#4B5563] tracking-wide">
                      {displayBrand.brandName || game.brandName}
                    </span>
                    <div
                      className="mt-2 h-[1px] w-8"
                      style={{ backgroundColor: rgba(accent, 0.35) }}
                    />
                  </div>

                  <div className="relative z-10 flex flex-col items-center my-auto">
                    <SectorMotif sector={game.id} color={accent} />

                    <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0E1116] leading-tight max-w-[18ch]">
                      {game.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#4B5563] max-w-[22ch]">
                      {game.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => onActivate(game)}
                      style={{ backgroundColor: accent, color: accentInk }}
                      className="mt-6 h-11 px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Play Live
                    </button>
                  </div>

                  <div className="relative z-10 w-full">
                    <div
                      className="py-2 px-3 rounded-lg border border-dashed text-[11px] font-mono font-semibold tracking-wider text-[#0E1116] bg-white/75"
                      style={{ borderColor: rgba(accent, 0.45) }}
                    >
                      {displayBrand.couponCode || game.couponCode}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Slim Bottom Home Indicator Safe-Area */}
            <div
              aria-hidden="true"
              className="shrink-0 h-[14px] w-full bg-[#0E1116] flex items-center justify-center"
            >
              <span className="w-[96px] h-[3.5px] rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Single-Line Caption */}
      <div className="mt-3.5 min-h-[20px] text-center flex items-center justify-center gap-2 text-xs whitespace-nowrap">
        <span className={isActive ? 'font-semibold text-[#0E1116]' : 'font-medium text-[#4B5563]'}>
          {game.title}
        </span>
        <span aria-hidden="true" className="text-[#9CA3AF]">
          ·
        </span>
        {isActive ? (
          <span className="font-medium text-[#0E1116]">Playing live</span>
        ) : (
          <button
            type="button"
            onClick={() => onActivate(game)}
            className="text-[#6B7280] hover:text-[#0E1116] underline underline-offset-2 decoration-[#C8CFD8] cursor-pointer transition-colors"
          >
            Tap to play
          </button>
        )}
      </div>
    </div>
  );
});
