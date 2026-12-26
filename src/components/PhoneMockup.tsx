import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  buildGameUrlWithParams,
  getGameTargetOrigin,
  type BrandConfig,
} from '../config';
import { rgba } from '../utils/color';

interface PhoneMockupProps {
  brand: BrandConfig;
  querySyncVersion: number;
}

export function PhoneMockup({ brand, querySyncVersion }: PhoneMockupProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const targetOrigin = useMemo(() => getGameTargetOrigin(brand.gameUrl), [brand.gameUrl]);
  const liveQueryUrl = useMemo(() => buildGameUrlWithParams(brand), [brand]);

  // Update src immediately on preset/sector change (querySyncVersion),
  // and debounce continuous typing/color drags so the embedded game stays responsive.
  const [iframeSrc, setIframeSrc] = useState<string>(liveQueryUrl);
  const [loading, setLoading] = useState<boolean>(true);
  const lastVersionRef = useRef(querySyncVersion);
  const lastBaseUrlRef = useRef(brand.gameUrl);

  useEffect(() => {
    const baseChanged = lastBaseUrlRef.current !== brand.gameUrl;
    const presetClicked = lastVersionRef.current !== querySyncVersion;

    if (baseChanged || presetClicked) {
      lastBaseUrlRef.current = brand.gameUrl;
      lastVersionRef.current = querySyncVersion;
      if (baseChanged) {
        setLoading(true);
      }
      setIframeSrc(liveQueryUrl);
      return;
    }

    const timer = window.setTimeout(() => {
      setIframeSrc(liveQueryUrl);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [brand.gameUrl, liveQueryUrl, querySyncVersion]);

  // Safety timeout so loading overlay never lingers if onLoad is suppressed
  useEffect(() => {
    if (!loading) return;
    const fallback = window.setTimeout(() => setLoading(false), 3500);
    return () => window.clearTimeout(fallback);
  }, [loading, iframeSrc]);

  const sendBrandMessage = useCallback(() => {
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
  }, [brand.accentColor, brand.brandName, brand.couponCode, targetOrigin]);

  // Immediately push live postMessage updates whenever inputs change
  useEffect(() => {
    sendBrandMessage();
  }, [sendBrandMessage]);

  const handleIframeLoad = () => {
    setLoading(false);
    sendBrandMessage();
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-2 lg:py-0">
      {/* Subtle dynamic brand glow behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-8 bottom-8 rounded-full blur-3xl opacity-55 transition-colors duration-300"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${rgba(brand.accentColor, 0.28)} 0%, transparent 68%)`,
        }}
      />

      {/* Realistic Borderless Smartphone Mockup */}
      <div className="relative z-10 w-full max-w-[330px] sm:max-w-[348px]">
        {/* Side hardware buttons */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[2.5px] top-[104px] w-[3px] h-7 rounded-l-sm bg-[#272B33]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[2.5px] top-[148px] w-[3px] h-12 rounded-l-sm bg-[#272B33]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[2.5px] top-[206px] w-[3px] h-12 rounded-l-sm bg-[#272B33]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -right-[2.5px] top-[156px] w-[3px] h-16 rounded-r-sm bg-[#272B33]"
        />

        {/* Sleek Outer Frame */}
        <div className="relative rounded-[48px] p-[9px] bg-gradient-to-b from-[#2A2F38] via-[#12151B] to-[#1D2129] phone-shadow">
          {/* Inner Display Screen */}
          <div className="relative w-full aspect-[9/19] rounded-[39px] overflow-hidden bg-[#0E1116] flex flex-col">
            {/* Slim Top Sensor Safe-Area so published game UI is never obstructed */}
            <div
              aria-hidden="true"
              className="shrink-0 h-[28px] w-full bg-[#0E1116] flex items-center justify-center"
            >
              <div className="w-[82px] h-[18px] rounded-full bg-[#050608] flex items-center justify-end pr-2 border border-white/[0.06]">
                <span className="w-2 h-2 rounded-full bg-[#1C222D] ring-1 ring-white/10" />
              </div>
            </div>

            {/* Live Interactive Game Iframe — fills 100% of remaining inner screen */}
            <div className="relative flex-1 w-full min-h-0 overflow-hidden bg-[#FFFFFF]">
              <iframe
                ref={iframeRef}
                key={brand.gameUrl}
                src={iframeSrc}
                title={`${brand.brandName || 'Brand'} live interactive mini-game`}
                onLoad={handleIframeLoad}
                scrolling="no"
                allow="autoplay; fullscreen; clipboard-write; gamepad"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full block border-0 overflow-hidden bg-[#FFFFFF]"
              />

              {loading && (
                <div
                  aria-live="polite"
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#F6F7F9]"
                >
                  <div
                    className="w-7 h-7 rounded-full border-2 border-[#D8DDE5] animate-spin"
                    style={{ borderTopColor: brand.accentColor }}
                  />
                  <span className="text-xs font-medium text-[#4B5563]">
                    Loading {brand.brandName || 'game'}...
                  </span>
                </div>
              )}
            </div>

            {/* Minimal Bottom Home Indicator Safe-Area */}
            <div
              aria-hidden="true"
              className="shrink-0 h-[16px] w-full bg-[#0E1116] flex items-center justify-center"
            >
              <span className="w-[104px] h-[3.5px] rounded-full bg-white/30" />
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-[#6B7280]">
          Live embedded game · Tap or drag inside the screen to play
        </p>
      </div>
    </div>
  );
}
