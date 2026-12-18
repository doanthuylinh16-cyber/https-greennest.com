import React from 'react';
import { Globe, ShoppingBag } from 'lucide-react';
import { Language, PageId, formatVnd } from '../data/greennestData';
import { GreenNestLogoMark } from './GreenNestLogoMark';

interface NavbarProps {
  lang: Language;
  activePage: PageId;
  cartCount: number;
  greenPoints: number;
  onNavigate: (page: PageId) => void;
  onChangeLang: (lang: Language) => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  activePage,
  cartCount,
  greenPoints,
  onNavigate,
  onChangeLang,
  onOpenCart,
}) => {
  const navItems: { id: PageId; labelEn: string; labelVi: string }[] = [
    { id: 'home', labelEn: 'Home', labelVi: 'Trang chủ' },
    { id: 'campaign', labelEn: 'Small Green Steps', labelVi: 'Small Green Steps' },
    { id: 'shop', labelEn: 'Shop', labelVi: 'Sản phẩm' },
    { id: 'business', labelEn: 'For Business', labelVi: 'Doanh nghiệp' },
    { id: 'journal', labelEn: 'Journal', labelVi: 'Blog' },
  ];

  const linkClass = (id: PageId) =>
    `text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
      activePage === id
        ? 'text-[#2D4739] border-b-2 border-[#2D4739]'
        : 'text-[#1F2622]/80 hover:text-[#2D4739]'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F5F2EB]/95 backdrop-blur-md border-b border-[#2D4739]/14">
        <div className="max-w-[1180px] mx-auto px-6 h-[68px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2.5 text-[#2D4739] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4739]"
          >
            <span className="w-[34px] h-[34px] rounded-[10px] bg-[#2D4739] grid place-items-center shrink-0">
              <GreenNestLogoMark
                className="w-[22px] h-[22px]"
                primaryColor="#F5F2EB"
                accentColor="#C8A97E"
              />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">
              GreenNest
            </span>
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={linkClass(item.id)}
              >
                {lang === 'en' ? item.labelEn : item.labelVi}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (Cart Drawer) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D4739] text-white text-sm font-semibold hover:bg-[#4A6B3E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4739]"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'en' ? 'Cart' : 'Giỏ hàng'}</span>
              <span className="tabular-nums font-mono-tech text-xs bg-white/15 px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Non-sticky Storefront Utility & Mobile Page Strip */}
      <div className="bg-[#EAE4D7]/70 border-b border-[#2D4739]/12">
        <div className="max-w-[1180px] mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {/* Mobile quick links */}
            <div className="flex lg:hidden flex-wrap items-center gap-x-3.5 gap-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`font-semibold cursor-pointer whitespace-nowrap ${
                    activePage === item.id ? 'text-[#2D4739] underline' : 'text-[#58635D]'
                  }`}
                >
                  {lang === 'en' ? item.labelEn : item.labelVi}
                </button>
              ))}
              <span aria-hidden="true" className="text-[#9C7A4C]">·</span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                activePage === 'about'
                  ? 'text-[#2D4739] underline underline-offset-4'
                  : 'text-[#58635D] hover:text-[#2D4739]'
              }`}
            >
              {lang === 'en' ? 'About & Brand Kit' : 'Giới thiệu & Bộ nhận diện'}
            </button>
            <span aria-hidden="true" className="text-[#9C7A4C]">·</span>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                activePage === 'admin'
                  ? 'text-[#2D4739] underline underline-offset-4'
                  : 'text-[#58635D] hover:text-[#2D4739]'
              }`}
            >
              {lang === 'en' ? 'Store Admin (Back-End)' : 'Trang quản trị (Admin)'}
            </button>
            <span aria-hidden="true" className="hidden sm:inline text-[#9C7A4C]">·</span>
            <span className="hidden sm:inline text-[#2D4739] font-medium tabular-nums">
              {lang === 'en'
                ? `Green Points: ${greenPoints} pts (${formatVnd(greenPoints * 20)} value)`
                : `Điểm thưởng xanh: ${greenPoints} điểm (${formatVnd(greenPoints * 20)})`}
            </span>
          </div>

          <div
            className="inline-flex items-center gap-1 p-0.5 rounded-full bg-white border border-[#2D4739]/14"
            role="group"
            aria-label="Language Switcher"
          >
            <Globe className="w-3.5 h-3.5 text-[#58635D] ml-2" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#2D4739] text-white'
                  : 'text-[#58635D] hover:text-[#1F2622]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('vi')}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'vi'
                  ? 'bg-[#2D4739] text-white'
                  : 'text-[#58635D] hover:text-[#1F2622]'
              }`}
            >
              VI
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
