import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Leaf,
  Package,
  PiggyBank,
  Repeat,
  Sparkles,
} from 'lucide-react';
import {
  Language,
  PRODUCTS,
  PageId,
  SubscriptionCycle,
  formatVnd,
} from '../data/greennestData';
import { GreenNestLogoMark } from '../components/GreenNestLogoMark';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onQuickAdd: (productId: string, cycle: SubscriptionCycle, variant?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onNavigate,
  onQuickAdd,
}) => {
  const [householdSize, setHouseholdSize] = useState(2);
  const [yearsCount, setYearsCount] = useState(1);

  const brushesSaved = householdSize * 4 * yearsCount;
  const plasticBoxesSaved = householdSize * 4 * yearsCount;

  const reasons = [
    {
      icon: Leaf,
      titleEn: 'Plastic-Reducing Products',
      titleVi: 'Sản phẩm giảm nhựa',
      descEn:
        'Biodegradable bamboo handles replace petroleum plastic handles; nylon bristles are disclosed honestly for safe removal before composting.',
      descVi:
        'Tay cầm tre phân hủy sinh học thay thế cán nhựa; ghi nhãn trung thực phần lông nylon để rút bỏ trước khi ủ phân.',
    },
    {
      icon: Repeat,
      titleEn: 'Effortless Convenience',
      titleVi: 'Tiện lợi đúng chu kỳ',
      descEn:
        'Auto-delivery every 1, 2, or 3 months so you never forget to replace your toothbrush on time.',
      descVi:
        'Giao định kỳ tự động 1, 2 hoặc 3 tháng để bạn không phải nhớ ngày thay bàn chải mới.',
    },
    {
      icon: PiggyBank,
      titleEn: 'Save Money (~21.000đ/brush)',
      titleVi: 'Tiết kiệm (~21.000đ/cây)',
      descEn:
        'Smile Box 3-month subscription drops to 84.150đ (−15%)—around 21.000đ per brush with free shipping, close to P/S Bamboo Salt.',
      descVi:
        'Smile Box gói 3 tháng giảm 15% còn 84.150đ (~21.000đ/cây), miễn phí giao hàng, giá tương đương P/S Bamboo Salt.',
    },
    {
      icon: Package,
      titleEn: 'Plastic-Free Packaging',
      titleVi: 'Bao bì không nhựa',
      descEn:
        'Every product ships in a plastic-free recycled paper box with zero plastic blister packs or shrink wrap.',
      descVi:
        'Đóng gói bằng hộp giấy tái chế hoàn toàn không nhựa, loại bỏ vỉ nhựa ép nhiệt.',
    },
    {
      icon: Sparkles,
      titleEn: 'Personalized B2B Branding',
      titleVi: 'Khắc logo cá nhân hóa',
      descEn:
        'Custom laser-engraved bamboo toothbrushes and 3-month Hotel Kits starting from 100 units with free logo mockups.',
      descVi:
        'Khắc laser logo trên cán tre và gói Hotel Kit định kỳ cho khách sạn từ 100 cây, tặng mockup miễn phí.',
    },
    {
      icon: Award,
      titleEn: 'Greener Daily Lifestyle',
      titleVi: 'Lối sống xanh bền vững',
      descEn:
        'Earn 1 Green Point per 1.000đ spent (1 point = 20đ off your next order) as you build lasting low-plastic habits.',
      descVi:
        'Tích 1 Điểm thưởng xanh mỗi 1.000đ chi tiêu (1 điểm = 20đ cho đơn sau) khi duy trì thói quen sống xanh.',
    },
  ];

  const featuredIds = ['smile-box', 'cotton-swabs', 'shampoo-bar'];
  const featuredProducts = PRODUCTS.filter((p) => featuredIds.includes(p.id));

  return (
    <div className="space-y-0">
      {/* Main Hero Banner */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#4A6B3E] mb-4">
                {lang === 'en'
                  ? 'Small greener choices, every day · B2C Subscriptions & B2B Hotel Kits'
                  : 'Small greener choices, every day · Gói định kỳ B2C & Quà tặng B2B'}
              </p>
              <h1 className="font-display text-[clamp(2.2rem,4vw,3.35rem)] font-bold leading-[1.15] text-[#2D4739] mb-5">
                {lang === 'en'
                  ? "With GreenNest, you don't have to change your whole life to protect the planet."
                  : 'Cùng GreenNest, bạn không cần thay đổi cả cuộc sống để bảo vệ hành tinh.'}
              </h1>
              <p className="text-lg text-[#58635D] leading-relaxed max-w-xl mb-8">
                {lang === 'en'
                  ? 'Just start with small, greener choices every day. Plastic-reducing bamboo essentials delivered on your schedule—honestly labeled and priced for real daily life.'
                  : 'Hãy bắt đầu từ những lựa chọn xanh nhỏ mỗi ngày. Sản phẩm tre giảm nhựa giao tự động đúng chu kỳ, ghi nhãn trung thực và giá hợp lý.'}
              </p>
              <div className="flex flex-wrap gap-3.5 mb-10">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2D4739] text-white font-semibold text-sm hover:bg-[#4A6B3E] transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'en' ? 'Shop Smile Box (From 84.150đ)' : 'Mua Smile Box (Từ 84.150đ)'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('campaign')}
                  className="inline-flex items-center px-6 py-3.5 rounded-full border-[1.5px] border-[#2D4739] text-[#2D4739] font-semibold text-sm hover:bg-[#2D4739] hover:text-white transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Small Green Steps Campaign' : 'Chiến dịch Small Green Steps'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-5 pt-6 border-t border-[#2D4739]/14">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739] tabular-nums">
                  ~21.000đ
                </div>
                <div className="text-xs sm:text-sm text-[#58635D] mt-1">
                  {lang === 'en' ? 'Per brush on 3-mo Smile Box' : 'Mỗi cây gói Smile Box 3 tháng'}
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739] tabular-nums">
                  0đ
                </div>
                <div className="text-xs sm:text-sm text-[#58635D] mt-1">
                  {lang === 'en' ? 'Shipping on all subscriptions' : 'Phí giao mọi gói định kỳ'}
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739] tabular-nums">
                  2%
                </div>
                <div className="text-xs sm:text-sm text-[#58635D] mt-1">
                  {lang === 'en' ? 'Green Points (1 pt = 20đ)' : 'Điểm xanh (1 điểm = 20đ)'}
                </div>
              </div>
            </div>
          </div>

          {/* Right Flagship Smile Box Showcase Card */}
          <div className="lg:col-span-5 bg-[#2D4739] text-[#F5F2EB] rounded-[28px] p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C8A97E]">
                  {lang === 'en' ? 'Flagship Subscription' : 'Sản phẩm chủ lực'}
                </span>
                <GreenNestLogoMark
                  className="w-8 h-8"
                  primaryColor="#F5F2EB"
                  accentColor="#C8A97E"
                />
              </div>
              <h2 className="font-display text-3xl font-bold text-white mb-2">
                GreenNest Smile Box
              </h2>
              <p className="text-sm text-[#F5F2EB]/80 leading-relaxed mb-6">
                {lang === 'en'
                  ? '4 bamboo toothbrushes (4 Adult or 2 Adult + 2 Kids) in a plastic-free recycled paper box. Dentists recommend replacing every 3 months—our 3-month cycle saves 15% automatically.'
                  : '4 bàn chải tre (4 người lớn hoặc 2 người lớn + 2 trẻ em) trong hộp giấy tái chế không nhựa. Trùng khớp khuyến nghị thay bàn chải mỗi 3 tháng.'}
              </p>

              {/* Subscription Cycles Breakdown */}
              <div className="space-y-2.5 text-sm border-t border-white/15 pt-5">
                <div className="flex justify-between">
                  <span className="text-[#F5F2EB]/75">
                    {lang === 'en' ? 'Retail (One-time)' : 'Mua lẻ một lần'}
                  </span>
                  <span className="font-bold tabular-nums">99.000đ</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F5F2EB]/75">
                    {lang === 'en' ? 'Every 1 month (−10%)' : 'Gói 1 tháng (−10%)'}
                  </span>
                  <span className="font-bold tabular-nums">89.100đ</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F5F2EB]/75">
                    {lang === 'en' ? 'Every 2 months (−12%)' : 'Gói 2 tháng (−12%)'}
                  </span>
                  <span className="font-bold tabular-nums">87.120đ</span>
                </div>
                <div className="flex justify-between text-[#C8A97E] font-bold pt-2 border-t border-white/15">
                  <span>
                    {lang === 'en' ? 'Every 3 months (−15% · Best)' : 'Gói 3 tháng (−15% · Khuyên dùng)'}
                  </span>
                  <span className="tabular-nums">84.150đ</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between gap-4">
              <span className="text-xs text-[#F5F2EB]/75 tabular-nums">
                {lang === 'en'
                  ? 'Earns 84 Green Points = 1.680đ off next order'
                  : 'Tích 84 điểm xanh = giảm 1.680đ đơn sau'}
              </span>
              <button
                type="button"
                onClick={() =>
                  onQuickAdd(
                    'smile-box',
                    '3m',
                    lang === 'en' ? '4 Adult Brushes' : '4 Bàn chải người lớn',
                  )
                }
                className="px-4 py-2 rounded-full bg-[#C8A97E] text-[#1F2622] text-xs font-bold hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'en' ? 'Add 3-Mo Plan' : 'Thêm gói 3 tháng'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Reasons to Choose GreenNest (Section 1.5 Infographic Grid) */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#2D4739]/14">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2D4739] mb-3">
              {lang === 'en'
                ? '6 Reasons to Choose GreenNest'
                : '6 Lý Do Khách Hàng Chọn GreenNest'}
            </h2>
            <p className="text-[#58635D]">
              {lang === 'en'
                ? 'Built around three core values: Green, Easy, and Honest.'
                : 'Xây dựng trên 3 giá trị cốt lõi: Green (Xanh), Easy (Dễ dàng), Honest (Trung thực).'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.titleEn}
                  className="bg-[#F5F2EB] rounded-[20px] p-7 border border-[#2D4739]/14"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#2D4739]/10 text-[#2D4739] grid place-items-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#2D4739] mb-2">
                    {lang === 'en' ? item.titleEn : item.titleVi}
                  </h3>
                  <p className="text-sm text-[#58635D] leading-relaxed">
                    {lang === 'en' ? item.descEn : item.descVi}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products & Subscription Block */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2D4739]">
                {lang === 'en' ? 'Featured Subscription Essentials' : 'Sản Phẩm Nổi Bật Có Gói Định Kỳ'}
              </h2>
              <p className="text-sm text-[#58635D] mt-1">
                {lang === 'en'
                  ? 'Free shipping on every subscription order. Honest labeling on every box.'
                  : 'Miễn phí giao hàng mọi đơn định kỳ. Ghi nhãn trung thực trên từng hộp.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="text-sm font-bold text-[#2D4739] hover:underline underline-offset-4 cursor-pointer"
            >
              {lang === 'en' ? 'View all 5 products →' : 'Xem tất cả 5 sản phẩm →'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="bg-white rounded-[20px] p-6 border border-[#2D4739]/14 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-[#4A6B3E] mb-2">
                    {lang === 'en' ? product.subtitleEn : product.subtitleVi}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#2D4739] mb-2">
                    {lang === 'en' ? product.nameEn : product.nameVi}
                  </h3>
                  <p className="text-sm text-[#58635D] leading-relaxed mb-4">
                    {lang === 'en' ? product.descEn : product.descVi}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#2D4739]/12 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#58635D]">
                      {lang === 'en' ? '3-month plan (−15%)' : 'Gói 3 tháng (−15%)'}
                    </span>
                    <div className="text-right tabular-nums">
                      <span className="text-xs line-through text-[#58635D] mr-2">
                        {formatVnd(product.retailPrice)}
                      </span>
                      <span className="font-bold text-lg text-[#2D4739]">
                        {formatVnd(product.subPrices?.['3m'] ?? product.retailPrice)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onQuickAdd(
                        product.id,
                        '3m',
                        product.variantsEn
                          ? lang === 'en'
                            ? product.variantsEn[0]
                            : product.variantsVi?.[0]
                          : undefined,
                      )
                    }
                    className="w-full py-2.5 px-4 rounded-full bg-[#2D4739] text-white text-xs font-semibold hover:bg-[#4A6B3E] transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Subscribe (3 Months · Free Ship)' : 'Đăng ký gói 3 tháng (Freeship)'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Plastic Toothbrush Counter (Section 3.2 Special Feature) */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#2D4739]/14">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="bg-[#F5F2EB] rounded-[28px] p-8 sm:p-12 border border-[#2D4739]/14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4A6B3E]">
                {lang === 'en' ? 'Plastic-Reduction Impact Counter' : 'Bộ Đếm Giảm Rác Thải Nhựa'}
              </span>
              <h2 className="font-display text-3xl font-bold text-[#2D4739]">
                {lang === 'en'
                  ? 'How many plastic toothbrushes can your household avoid?'
                  : 'Gia đình bạn giảm được bao nhiêu bàn chải nhựa mỗi năm?'}
              </h2>
              <p className="text-sm text-[#58635D] leading-relaxed">
                {lang === 'en'
                  ? 'Dentists recommend changing toothbrushes every 3 months (4 brushes per person each year). Switching to plastic-reducing bamboo handles and paper boxes keeps plastic waste out of landfills.'
                  : 'Theo khuyến nghị thay bàn chải mỗi 3 tháng (4 cây/người/năm), chuyển sang cán tre giảm nhựa và hộp giấy tái chế giúp cắt giảm đáng kể rác thải nhựa sinh hoạt.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label
                    htmlFor="hh-size"
                    className="flex justify-between text-xs font-bold text-[#2D4739] mb-1.5"
                  >
                    <span>{lang === 'en' ? 'Household members' : 'Số thành viên'}</span>
                    <span className="tabular-nums">{householdSize}</span>
                  </label>
                  <input
                    id="hh-size"
                    type="range"
                    min={1}
                    max={8}
                    value={householdSize}
                    onChange={(e) => setHouseholdSize(Number(e.target.value))}
                    className="w-full accent-[#2D4739] cursor-pointer"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hh-years"
                    className="flex justify-between text-xs font-bold text-[#2D4739] mb-1.5"
                  >
                    <span>{lang === 'en' ? 'Timeframe (years)' : 'Thời gian (năm)'}</span>
                    <span className="tabular-nums">{yearsCount}</span>
                  </label>
                  <input
                    id="hh-years"
                    type="range"
                    min={1}
                    max={5}
                    value={yearsCount}
                    onChange={(e) => setYearsCount(Number(e.target.value))}
                    className="w-full accent-[#2D4739] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#2D4739] text-white rounded-2xl p-6 flex flex-col justify-between">
                <span className="text-xs uppercase tracking-wider text-[#C8A97E] font-semibold">
                  {lang === 'en' ? 'Plastic Handles Avoided' : 'Cán nhựa được thay thế'}
                </span>
                <div className="font-display text-5xl font-bold tabular-nums my-3">
                  {brushesSaved}
                </div>
                <p className="text-xs text-[#F5F2EB]/80">
                  {lang === 'en'
                    ? 'Biodegradable bamboo handles instead of virgin plastic.'
                    : 'Tay cầm tre phân hủy sinh học thay cho nhựa nguyên sinh.'}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-[#2D4739]/14 flex flex-col justify-between">
                <span className="text-xs uppercase tracking-wider text-[#4A6B3E] font-semibold">
                  {lang === 'en' ? 'Plastic Blisters Saved' : 'Vỉ nhựa ép nhiệt giảm bớt'}
                </span>
                <div className="font-display text-5xl font-bold text-[#2D4739] tabular-nums my-3">
                  {plasticBoxesSaved}
                </div>
                <p className="text-xs text-[#58635D]">
                  {lang === 'en'
                    ? 'Plastic-free recycled paper boxes shipped.'
                    : 'Đóng gói bằng hộp giấy tái chế không nhựa.'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#58635D]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#2D4739]" aria-hidden="true" />
              {lang === 'en' ? 'Bamboo handle, nylon bristles (honest label)' : 'Tay cầm tre, lông nylon (ghi nhãn trung thực)'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#2D4739]" aria-hidden="true" />
              {lang === 'en' ? 'Free shipping on all subscription orders' : 'Miễn phí giao hàng mọi đơn định kỳ'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#2D4739]" aria-hidden="true" />
              {lang === 'en' ? 'Hanoi hotel bamboo kits from 100 pcs' : 'Hotel Kit khắc logo từ 100 cây'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
