import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { Language } from '../data/greennestData';
import {
  buildGreenNestSvgString,
  GreenNestLogoMark,
} from './GreenNestLogoMark';

interface LogoShowcaseSectionProps {
  lang: Language;
}

type LogoVariant = 'cream' | 'forest' | 'laser';

const GENERATED_LOGO_PATH = '/src/assets/images/greennest_brand_logo_1797246446363.jpg';

export const LogoShowcaseSection: React.FC<LogoShowcaseSectionProps> = ({ lang }) => {
  const [variant, setVariant] = useState<LogoVariant>('cream');
  const [imgFailed, setImgFailed] = useState(false);

  const handleDownloadSvg = () => {
    const svgContent = buildGreenNestSvgString(variant);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `greennest-logo-${variant}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    const svgContent = buildGreenNestSvgString(variant);
    const img = new Image();
    const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, 1024, 1024);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `greennest-logo-${variant}.png`;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const lockupStyles: Record<
    LogoVariant,
    { bg: string; primary: string; accent: string; sub: string }
  > = {
    cream: {
      bg: 'bg-[#F5F2EB] border-[#2D4739]/14',
      primary: '#2D4739',
      accent: '#C8A97E',
      sub: '#58635D',
    },
    forest: {
      bg: 'bg-[#2D4739] border-[#2D4739]',
      primary: '#F5F2EB',
      accent: '#C8A97E',
      sub: 'rgba(245,242,235,0.75)',
    },
    laser: {
      bg: 'bg-[#DFC298] border-[#C8A97E]',
      primary: '#56381A',
      accent: '#734E29',
      sub: '#5C3D1E',
    },
  };

  const currentLockup = lockupStyles[variant];

  return (
    <section id="brand-logo" className="py-16 lg:py-20 bg-white border-t border-[#2D4739]/14">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[680px] mx-auto text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2D4739] leading-[1.18] mb-3">
            {lang === 'en'
              ? 'GreenNest Bird’s Nest Logo & Vector Kit'
              : 'Logo Tổ Chim GreenNest & Bộ File Tải Về'}
          </h2>
          <p className="text-[#58635D] text-base leading-relaxed">
            {lang === 'en'
              ? 'Inspired by a nest built twig by twig—paired with twin bamboo leaves for Smile Box packaging and laser-engraved B2B handles.'
              : 'Lấy cảm hứng từ chiếc tổ chim được đan từ từng cành nhỏ—tối ưu cho cả hộp giấy Smile Box và khắc laser cán tre B2B.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-[#F5F2EB] rounded-[20px] p-7 border border-[#2D4739]/14 flex flex-col justify-between">
            <div className="aspect-square w-full max-w-[300px] mx-auto rounded-2xl overflow-hidden bg-[#F5F2EB] border border-[#2D4739]/12 flex items-center justify-center">
              {!imgFailed ? (
                <img
                  src={GENERATED_LOGO_PATH}
                  alt="GreenNest Bird Nest Bamboo Logo"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <GreenNestLogoMark
                    className="w-28 h-28"
                    primaryColor="#2D4739"
                    accentColor="#C8A97E"
                  />
                </div>
              )}
            </div>
            <div className="mt-6 pt-5 border-t border-[#2D4739]/12 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#2D4739]">
                  {lang === 'en' ? 'Primary Emblem (1:1)' : 'Biểu tượng chính (1:1)'}
                </h3>
                <p className="text-xs text-[#58635D] mt-0.5">
                  {lang === 'en'
                    ? 'Ready for brand boards & report slides'
                    : 'Dùng cho báo cáo, slide và hồ sơ'}
                </p>
              </div>
              <a
                href={GENERATED_LOGO_PATH}
                download="greennest-brand-emblem.jpg"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#2D4739] text-[#2D4739] text-xs font-semibold hover:bg-[#2D4739] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>JPG</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F5F2EB] rounded-[20px] p-7 sm:p-8 border border-[#2D4739]/14 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#2D4739]">
                    {lang === 'en' ? 'Logo Variants' : 'Các phiên bản Logo'}
                  </h3>
                  <p className="text-sm text-[#58635D]">
                    {lang === 'en'
                      ? 'Preview on cream paper, forest green, or laser-etched bamboo.'
                      : 'Xem trước trên nền kem, xanh rừng hoặc nền tre khắc laser.'}
                  </p>
                </div>

                <div className="inline-flex p-1 rounded-full bg-[#EAE4D7] border border-[#2D4739]/14">
                  <button
                    type="button"
                    onClick={() => setVariant('cream')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      variant === 'cream'
                        ? 'bg-[#2D4739] text-white'
                        : 'text-[#58635D] hover:text-[#1F2622]'
                    }`}
                  >
                    {lang === 'en' ? 'Cream' : 'Nền Kem'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVariant('forest')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      variant === 'forest'
                        ? 'bg-[#2D4739] text-white'
                        : 'text-[#58635D] hover:text-[#1F2622]'
                    }`}
                  >
                    {lang === 'en' ? 'Forest' : 'Xanh Rừng'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVariant('laser')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      variant === 'laser'
                        ? 'bg-[#2D4739] text-white'
                        : 'text-[#58635D] hover:text-[#1F2622]'
                    }`}
                  >
                    {lang === 'en' ? 'Laser' : 'Khắc Laser'}
                  </button>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-8 sm:p-10 flex flex-col items-center justify-center min-h-[210px] transition-colors duration-200 ${currentLockup.bg}`}
              >
                <GreenNestLogoMark
                  className="w-24 h-24 mb-3"
                  primaryColor={currentLockup.primary}
                  accentColor={currentLockup.accent}
                />
                <div
                  className="font-display text-3xl sm:text-4xl font-bold tracking-[0.1em] uppercase"
                  style={{ color: currentLockup.primary }}
                >
                  GREENNEST
                </div>
                <div
                  className="text-xs tracking-[0.14em] uppercase mt-1.5 font-semibold"
                  style={{ color: currentLockup.sub }}
                >
                  Small greener choices, every day
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#2D4739]/12 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#58635D] max-w-sm">
                {lang === 'en'
                  ? 'Export scalable SVG vector or 1024×1024 px PNG.'
                  : 'Tải trực tiếp file vector SVG hoặc PNG 1024×1024 px.'}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#2D4739] text-[#2D4739] text-xs font-semibold hover:bg-[#2D4739] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Download SVG' : 'Tải SVG'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D4739] text-white text-xs font-semibold hover:bg-[#4A6B3E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Download PNG' : 'Tải PNG'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
