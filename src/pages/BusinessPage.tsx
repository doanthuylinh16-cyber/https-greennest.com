import React, { useState } from 'react';
import { Check, CheckCircle2, Upload } from 'lucide-react';
import {
  Language,
  formatVnd,
  getB2BUnitPrice,
} from '../data/greennestData';
import { GreenNestLogoMark } from '../components/GreenNestLogoMark';

interface BusinessPageProps {
  lang: Language;
  onSubmitB2BQuote: (payload: {
    company: string;
    contact: string;
    quantity: number;
    isHotelKit: boolean;
    unitPrice: number;
    totalVnd: number;
    brandText: string;
    logoFileName?: string;
  }) => string;
}

export const BusinessPage: React.FC<BusinessPageProps> = ({
  lang,
  onSubmitB2BQuote,
}) => {
  const [brandText, setBrandText] = useState('HANOI HERITAGE HOTEL');
  const [fontStyle, setFontStyle] = useState<'lexend' | 'nunito' | 'mono'>('lexend');
  const [emblem, setEmblem] = useState<'greennest' | 'none'>('greennest');
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [uploadedLogoName, setUploadedLogoName] = useState<string>('');

  const [quantity, setQuantity] = useState<number>(300);
  const [isHotelKit, setIsHotelKit] = useState<boolean>(true);

  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [err, setErr] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const unitPrice = getB2BUnitPrice(quantity, isHotelKit);
  const batchTotal = unitPrice * quantity;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedLogoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedLogoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !contact.trim()) {
      setErr(
        lang === 'en'
          ? 'Please enter your hotel / company name and business contact.'
          : 'Vui lòng nhập tên khách sạn / doanh nghiệp và thông tin liên hệ.',
      );
      return;
    }
    setErr('');
    const code = onSubmitB2BQuote({
      company: company.trim(),
      contact: contact.trim(),
      quantity,
      isHotelKit,
      unitPrice,
      totalVnd: batchTotal,
      brandText: brandText.trim() || company.trim(),
      logoFileName: uploadedLogoName || undefined,
    });
    setSubmittedCode(code);
    setCompany('');
    setContact('');
    setNotes('');
  };

  const fontClass =
    fontStyle === 'lexend'
      ? 'font-display tracking-[0.08em]'
      : fontStyle === 'mono'
        ? 'font-mono-tech text-sm tracking-[0.14em]'
        : 'tracking-[0.06em]';

  return (
    <div className="py-14 lg:py-20">
      <div className="max-w-[1180px] mx-auto px-6 space-y-14">
        {/* Header + Hanoi Regulation Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-[#2D4739]/14">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#4A6B3E]">
              {lang === 'en'
                ? 'B2B Custom Laser Engraving & GreenNest Hotel Kit'
                : 'Khắc Laser B2B & GreenNest Hotel Kit'}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#2D4739] leading-[1.15]">
              {lang === 'en'
                ? 'Plastic-Reducing Bamboo Kits for Hotels & Corporate Gifting'
                : 'Bàn chải tre khắc logo cho Khách sạn & Quà tặng Doanh nghiệp'}
            </h1>
            <p className="text-base text-[#58635D] leading-relaxed">
              {lang === 'en'
                ? 'From January 1, 2026, Hanoi hotels face bans on single-use plastic toothbrushes (Resolution 22/2025/NQ-HĐND). Transition smoothly with custom laser-engraved bamboo brushes delivered in 10–14 days—with free logo mockups starting at 100 units.'
                : 'Từ 1/1/2026, khách sạn tại Hà Nội ngừng sử dụng bàn chải nhựa dùng một lần (Nghị quyết 22/2025/NQ-HĐND). Chuyển đổi dễ dàng với bàn chải tre khắc logo từ 100 cây, tặng mockup miễn phí, giao trong 10–14 ngày.'}
            </p>
          </div>

          {/* Exact B2B Tiered Pricing Table */}
          <div className="lg:col-span-5 bg-white rounded-[20px] p-6 border border-[#2D4739]/14">
            <h2 className="font-display text-xl font-bold text-[#2D4739] mb-4">
              {lang === 'en' ? 'B2B Tiered Pricing' : 'Bảng giá sỉ theo số lượng'}
            </h2>
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#2D4739]/18 text-xs text-[#58635D] uppercase">
                  <th className="py-2">{lang === 'en' ? 'Order Quantity' : 'Số lượng mỗi đơn'}</th>
                  <th className="py-2 text-right">{lang === 'en' ? 'Price / Unit' : 'Giá khắc logo'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D4739]/10 tabular-nums">
                <tr>
                  <td className="py-3 font-medium">100–299 {lang === 'en' ? 'units' : 'cây'}</td>
                  <td className="py-3 text-right font-bold text-[#2D4739]">26.000đ</td>
                </tr>
                <tr>
                  <td className="py-3 font-medium">300–999 {lang === 'en' ? 'units' : 'cây'}</td>
                  <td className="py-3 text-right font-bold text-[#2D4739]">21.000đ</td>
                </tr>
                <tr>
                  <td className="py-3 font-medium">1.000+ {lang === 'en' ? 'units' : 'cây'}</td>
                  <td className="py-3 text-right font-bold text-[#2D4739]">16.000đ</td>
                </tr>
              </tbody>
            </table>
            <div className="mt-4 pt-3 border-t border-[#2D4739]/12 text-xs text-[#4A6B3E] font-semibold">
              {lang === 'en'
                ? 'GreenNest Hotel Kit: 3-month recurring delivery · Extra 5% off 12-month contracts'
                : 'GreenNest Hotel Kit: Giao định kỳ 3 tháng/lần · Giảm thêm 5% khi ký hợp đồng 12 tháng'}
            </div>
          </div>
        </div>

        {/* Live Laser Preview + Quote Request */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Live Laser Logo Previewer */}
          <div className="lg:col-span-6 bg-white rounded-[20px] p-7 sm:p-8 border border-[#2D4739]/14 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#2D4739]">
                  {lang === 'en' ? 'Live Laser Engraving Preview' : 'Xem trước Logo Khắc Laser'}
                </h2>
                <p className="text-sm text-[#58635D]">
                  {lang === 'en'
                    ? 'Test your property name or upload your logo image to preview on the bamboo handle.'
                    : 'Nhập tên thương hiệu hoặc tải file logo để xem mô phỏng trực tiếp trên tay cầm tre.'}
                </p>
              </div>

              {/* Stage */}
              <div className="bg-[#23382D] rounded-xl px-5 py-9 flex flex-col items-center justify-center">
                <div
                  className="w-full max-w-[420px] h-[54px] rounded-full relative overflow-hidden flex items-center justify-center px-6"
                  style={{
                    background: 'linear-gradient(180deg, #E3C79E 0%, #C8A97E 55%, #AE8B5B 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.4), 0 12px 24px rgba(0,0,0,0.35)',
                  }}
                >
                  <div className="absolute inset-0 bamboo-grain-overlay pointer-events-none" />
                  <div className="relative z-10 flex items-center gap-2.5 text-[#523418] font-bold uppercase whitespace-nowrap">
                    {uploadedLogoUrl ? (
                      <img
                        src={uploadedLogoUrl}
                        alt="Uploaded brand mark"
                        className="h-7 w-auto max-w-[60px] object-contain mix-blend-multiply opacity-85"
                      />
                    ) : emblem === 'greennest' ? (
                      <GreenNestLogoMark
                        className="w-5 h-5 shrink-0"
                        primaryColor="#523418"
                        accentColor="#6D4822"
                      />
                    ) : null}
                    <span className={`truncate max-w-[250px] ${fontClass}`}>
                      {brandText.trim() || 'GREENNEST'}
                    </span>
                  </div>
                </div>
                <span className="text-[11px] text-[#F5F2EB]/70 mt-4">
                  {lang === 'en'
                    ? 'Ink-free thermal laser burn · Plastic-free recycled paper box included'
                    : 'Khắc nhiệt không mực · Đóng gói hộp giấy tái chế không nhựa'}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    {lang === 'en' ? 'Engraved Text (max 24 chars)' : 'Nội dung khắc trên thân tre (tối đa 24 ký tự)'}
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={brandText}
                    onChange={(e) => setBrandText(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      {lang === 'en' ? 'Font' : 'Kiểu chữ'}
                    </label>
                    <select
                      value={fontStyle}
                      onChange={(e) => setFontStyle(e.target.value as 'lexend' | 'nunito' | 'mono')}
                      className="w-full px-3 py-2.5 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm"
                    >
                      <option value="lexend">Lexend (Display)</option>
                      <option value="nunito">Nunito (Clean Sans)</option>
                      <option value="mono">Mono Technical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      {lang === 'en' ? 'Emblem' : 'Biểu tượng'}
                    </label>
                    <select
                      value={emblem}
                      onChange={(e) => setEmblem(e.target.value as 'greennest' | 'none')}
                      className="w-full px-3 py-2.5 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm"
                    >
                      <option value="greennest">GreenNest Nest Mark</option>
                      <option value="none">{lang === 'en' ? 'Text Only' : 'Chỉ khắc chữ'}</option>
                    </select>
                  </div>
                </div>

                {/* Upload Logo File */}
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    {lang === 'en'
                      ? 'Upload Your Logo (PNG / JPG / SVG for mockup)'
                      : 'Tải lên file Logo (PNG / JPG / SVG để xem thử)'}
                  </label>
                  <label className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-dashed border-[#2D4739]/35 bg-[#F5F2EB] text-xs font-semibold text-[#2D4739] cursor-pointer hover:bg-[#EAE4D7] transition-colors">
                    <span className="inline-flex items-center gap-2 truncate">
                      <Upload className="w-4 h-4 shrink-0" />
                      <span className="truncate">
                        {uploadedLogoName ||
                          (lang === 'en' ? 'Choose logo file...' : 'Chọn tệp logo của bạn...')}
                      </span>
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#2D4739]/12 text-xs text-[#58635D]">
              {lang === 'en'
                ? 'Note: Handle is biodegradable bamboo; bristles are soft nylon (pull out before composting).'
                : 'Ghi chú minh bạch: Tay cầm tre phân hủy sinh học; lông bàn chải là nylon (rút bỏ trước khi ủ phân).'}
            </div>
          </div>

          {/* Right: Hotel Kit Estimator & Quote Form */}
          <div className="lg:col-span-6 bg-[#2D4739] text-[#F5F2EB] rounded-[20px] p-7 sm:p-8 flex flex-col justify-between">
            {submittedCode ? (
              <div className="bg-white text-[#1F2622] rounded-2xl p-8 text-center space-y-4 my-auto">
                <CheckCircle2 className="w-12 h-12 text-[#2D4739] mx-auto" />
                <div className="font-mono-tech text-xs font-bold text-[#4A6B3E]">
                  {submittedCode}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#2D4739]">
                  {lang === 'en' ? 'B2B Quote & Mockup Requested' : 'Đã tiếp nhận yêu cầu báo giá B2B'}
                </h3>
                <p className="text-sm text-[#58635D]">
                  {lang === 'en'
                    ? 'Your request is now logged in the Store Admin. We will send your free laser mockup within 24 hours (10–14 day delivery upon approval).'
                    : 'Yêu cầu đã được lưu vào Trang quản trị. GreenNest sẽ gửi mockup miễn phí trong 24 giờ và giao hàng trong 10–14 ngày.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedCode(null)}
                  className="px-6 py-2.5 rounded-full bg-[#2D4739] text-white text-xs font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Create another B2B quote' : 'Tạo yêu cầu khác'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    {lang === 'en'
                      ? 'GreenNest Hotel Kit & Quote Request'
                      : 'Dự toán & Yêu cầu báo giá B2B'}
                  </h2>
                  <p className="text-xs text-[#F5F2EB]/75 mt-1">
                    {lang === 'en'
                      ? 'MOQ 100 units · Free mockup · Delivery in 10–14 days'
                      : 'Tối thiểu 100 cây · Mockup miễn phí · Giao trong 10–14 ngày'}
                  </p>
                </div>

                {/* Quantity Slider */}
                <div className="bg-[#23382D] rounded-xl p-4 space-y-3 border border-white/10">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{lang === 'en' ? 'Quantity per shipment:' : 'Số lượng mỗi đợt giao:'}</span>
                    <span className="text-[#C8A97E] text-sm font-bold tabular-nums">
                      {quantity.toLocaleString('vi-VN')} {lang === 'en' ? 'units' : 'cây'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={2000}
                    step={50}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full accent-[#C8A97E] cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {[100, 300, 500, 1000, 1500].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setQuantity(q)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold tabular-nums cursor-pointer ${
                          quantity === q
                            ? 'bg-[#C8A97E] text-[#1F2622]'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {q.toLocaleString('vi-VN')}
                      </button>
                    ))}
                  </div>

                  {/* Hotel Kit 12-month contract toggle */}
                  <label className="flex items-start gap-2.5 pt-2 border-t border-white/10 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={isHotelKit}
                      onChange={(e) => setIsHotelKit(e.target.checked)}
                      className="accent-[#C8A97E] mt-0.5 w-4 h-4"
                    />
                    <span>
                      <strong className="text-[#C8A97E]">GreenNest Hotel Kit:</strong>{' '}
                      {lang === 'en'
                        ? 'Deliver every 3 months on a 12-month contract (extra 5% off)'
                        : 'Giao định kỳ 3 tháng/lần, ký hợp đồng 12 tháng (giảm thêm 5%)'}
                    </span>
                  </label>

                  <div className="pt-2 border-t border-white/10 flex items-baseline justify-between text-sm tabular-nums">
                    <span>
                      {lang === 'en' ? 'Unit price:' : 'Đơn giá:'}{' '}
                      <strong className="text-[#C8A97E]">{formatVnd(unitPrice)}</strong>
                    </span>
                    <span className="font-bold text-white">
                      {lang === 'en' ? 'Batch:' : 'Tổng đợt:'} {formatVnd(batchTotal)}
                    </span>
                  </div>
                </div>

                {/* White Form Fields */}
                <div className="bg-white text-[#1F2622] rounded-xl p-5 space-y-3">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Hotel / Homestay / Company Name'
                        : 'Tên Khách sạn / Homestay / Doanh nghiệp'
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm"
                  />
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Business Email or Phone'
                        : 'Email công ty hoặc Số điện thoại'
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm"
                  />
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Notes (delivery schedule, Tết gifts, custom box...)'
                        : 'Ghi chú (lịch giao Hotel Kit, quà tặng Tết...)'
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm resize-none"
                  />
                  {err && <p className="text-xs font-semibold text-[#9E2A2B]">{err}</p>}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#2D4739] text-white text-sm font-semibold hover:bg-[#4A6B3E] transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {lang === 'en'
                        ? 'Request Free Logo Mockup & Quote'
                        : 'Gửi yêu cầu Mockup & Báo giá'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
