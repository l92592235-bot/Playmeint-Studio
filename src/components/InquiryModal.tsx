import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { CONTACT_EMAIL, type BrandConfig } from '../config';
import { getContrastTextColor } from '../utils/color';

interface InquiryModalProps {
  open: boolean;
  brand: BrandConfig;
  onClose: () => void;
}

const BUSINESS_TYPES = [
  'E-Commerce Store',
  'Cafe, Food & Retail',
  'Marketing Agency',
  'SaaS / Product Launch',
  'Other',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InquiryModal({ open, brand, onClose }: InquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [brandName, setBrandName] = useState(brand.brandName);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setBrandName(brand.brandName);
      setSubmitted(false);
      setCopied(false);
      setErrors({});
    }
  }, [open, brand.brandName]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const accentInk = getContrastTextColor(brand.accentColor);
  const resolvedBrand = brandName.trim() || brand.brandName || 'My Brand';

  const summaryText = [
    `Hi Playmint team,`,
    ``,
    `I'd like to order a custom branded mini-game for ${resolvedBrand}.`,
    ``,
    `Name: ${fullName.trim()}`,
    `Email: ${email.trim()}`,
    `Business Type: ${businessType}`,
    `Brand Name: ${resolvedBrand}`,
    `Discount Code: ${brand.couponCode}`,
    `Brand Accent Color: ${brand.accentColor}`,
    notes.trim() ? `Campaign Notes: ${notes.trim()}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Custom Branded Game Inquiry — ${resolvedBrand}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; email?: string } = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (!EMAIL_RE.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0E1116]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FFFFFF] rounded-2xl border border-[#E2E6EC] shadow-2xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#6B7280] hover:text-[#0E1116] hover:bg-[#F3F5F8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <h2
              id="inquiry-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#0E1116] pr-8"
            >
              Get This Game For Your Brand
            </h2>
            <p className="text-sm text-[#4B5563] mt-1.5 leading-relaxed">
              Share your launch details and we will prepare your white-label HTML5 build within 24 hours.
            </p>

            {/* Live Configuration Summary */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 py-3 px-4 rounded-xl bg-[#F6F7F9] border border-[#E6EAF0] text-xs text-[#374151]">
              <span className="inline-flex items-center gap-2 font-semibold text-[#0E1116]">
                <span
                  className="w-3 h-3 rounded-full border border-black/10 shrink-0"
                  style={{ backgroundColor: brand.accentColor }}
                  aria-hidden="true"
                />
                {brand.brandName || 'Your Brand'}
              </span>
              <span aria-hidden="true" className="text-[#9CA3AF]">
                ·
              </span>
              <span className="font-mono text-[#0E1116]">{brand.couponCode || 'SAVE20'}</span>
              <span aria-hidden="true" className="text-[#9CA3AF]">
                ·
              </span>
              <span className="font-mono text-[#6B7280]">{brand.accentColor}</span>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-[#374151] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Alex Morgan"
                    className="w-full h-11 px-3 text-sm text-[#0E1116] bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg placeholder:text-[#9CA3AF] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-[#374151] mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@yourbrand.com"
                    className="w-full h-11 px-3 text-sm text-[#0E1116] bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg placeholder:text-[#9CA3AF] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiry-business-type"
                    className="block text-xs font-medium text-[#374151] mb-1.5"
                  >
                    Business Type
                  </label>
                  <select
                    id="inquiry-business-type"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full h-11 px-3 text-sm text-[#0E1116] bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors"
                  >
                    {BUSINESS_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-brand"
                    className="block text-xs font-medium text-[#374151] mb-1.5"
                  >
                    Brand Name
                  </label>
                  <input
                    id="inquiry-brand"
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Your Brand"
                    className="w-full h-11 px-3 text-sm text-[#0E1116] bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg placeholder:text-[#9CA3AF] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block text-xs font-medium text-[#374151] mb-1.5"
                >
                  Campaign Goals or Launch Date (Optional)
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us where you plan to embed the game (Shopify store, QR code, paid ads, etc.)."
                  className="w-full p-3 text-sm text-[#0E1116] bg-[#FAFBFD] border border-[#D8DDE5] rounded-lg placeholder:text-[#9CA3AF] focus:outline-none focus:bg-[#FFFFFF] focus:border-[#0E1116] transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="submit"
                  style={{ backgroundColor: brand.accentColor, color: accentInk }}
                  className="h-11 px-6 rounded-lg text-sm font-semibold transition-all duration-150 hover:opacity-90 active:scale-[0.99] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1116]"
                >
                  Prepare My Inquiry
                </button>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-xs font-medium text-[#4B5563] hover:text-[#0E1116] transition-colors underline underline-offset-4 decoration-[#C8CFD8]"
                >
                  Or contact our team directly by email
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="py-2">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
              style={{ backgroundColor: brand.accentColor, color: accentInk }}
              aria-hidden="true"
            >
              <Check className="w-5 h-5" />
            </div>
            <h2
              id="inquiry-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#0E1116]"
            >
              Your Brand Brief Is Ready
            </h2>
            <p className="text-sm text-[#4B5563] mt-1.5 leading-relaxed">
              Send your pre-filled brief directly to{' '}
              <span className="font-medium text-[#0E1116]">our studio team</span> so we can kick off your 24-hour custom build.
            </p>

            <pre className="mt-5 p-4 rounded-xl bg-[#F6F7F9] border border-[#E2E6EC] text-xs font-sans text-[#374151] whitespace-pre-wrap leading-relaxed max-h-52 overflow-y-auto">
              {summaryText}
            </pre>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a
                href={mailtoHref}
                style={{ backgroundColor: brand.accentColor, color: accentInk }}
                className="flex-1 h-11 px-5 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                Open Email Draft
              </a>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="h-11 px-4 rounded-lg text-sm font-semibold border border-[#D8DDE5] text-[#0E1116] bg-[#FFFFFF] hover:bg-[#F3F5F8] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied Brief' : 'Copy Brief'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
