import React from 'react';
import {
  BRAND_COLORS,
  Language,
  TEAM_MEMBERS,
} from '../data/greennestData';
import { LogoShowcaseSection } from '../components/LogoShowcaseSection';

interface AboutPageProps {
  lang: Language;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang }) => {
  const coreValues = [
    {
      name: 'Green',
      descEn:
        'Replacing everyday single-use plastic handles and blister packs with biodegradable bamboo and plastic-free recycled paper packaging.',
      descVi:
        'Thay thế cán nhựa và vỉ nhựa dùng một lần bằng tay cầm tre phân hủy sinh học và bao bì giấy tái chế không nhựa.',
    },
    {
      name: 'Easy',
      descEn:
        'Making sustainable habits effortless through 1-, 2-, or 3-month automated deliveries with free shipping and Green Points rewards.',
      descVi:
        'Biến sống xanh thành thói quen nhẹ nhàng nhờ gói giao định kỳ 1, 2 hoặc 3 tháng miễn phí giao hàng và tích Điểm thưởng xanh.',
    },
    {
      name: 'Honest',
      descEn:
        'Communicating material facts openly—clearly stating bamboo handles and nylon bristles rather than claiming "100% plastic-free".',
      descVi:
        'Ghi nhãn minh bạch cấu tạo sản phẩm—nêu rõ tay cầm tre, lông nylon thay vì quảng cáo "100% không nhựa".',
    },
  ];

  return (
    <div>
      {/* Story & Core Values */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1180px] mx-auto px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#4A6B3E]">
                {lang === 'en'
                  ? 'About GreenNest · Founded in Hanoi'
                  : 'Về GreenNest · Startup TMĐT tại Hà Nội'}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#2D4739] leading-[1.15]">
                {lang === 'en'
                  ? 'A Nest Built From Small Greener Choices'
                  : 'Chiếc tổ ấm được dệt từ những lựa chọn xanh nhỏ mỗi ngày'}
              </h1>
              <p className="text-base text-[#58635D] leading-relaxed">
                {lang === 'en'
                  ? 'Just like a bird builds a nest twig by twig, sustainable living starts with small, repeatable daily choices. GreenNest serves both everyday households (B2C retail & Smile Box subscriptions) and hospitality partners (B2B laser-engraved bamboo brushes & Hotel Kits).'
                  : 'Như chiếc tổ chim được đan từ từng cành nhỏ, lối sống bền vững bắt đầu từ những thay đổi nhỏ dễ duy trì mỗi ngày. GreenNest phục vụ song song người tiêu dùng (B2C gói định kỳ Smile Box) và khách sạn, doanh nghiệp (B2B khắc laser & Hotel Kit).'}
              </p>
              <blockquote className="p-6 rounded-2xl bg-white border border-[#2D4739]/14 font-display text-lg font-semibold text-[#2D4739]">
                “With GreenNest, you don&apos;t have to change your whole life to protect the planet. Just start with small, greener choices every day.”
              </blockquote>
            </div>

            {/* Vision & Mission */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-[20px] p-6 border border-[#2D4739]/14">
                <h2 className="font-display text-xl font-bold text-[#2D4739] mb-2">
                  {lang === 'en' ? 'Vision' : 'Tầm nhìn'}
                </h2>
                <p className="text-sm text-[#58635D] leading-relaxed">
                  {lang === 'en'
                    ? 'To make plastic-reducing daily essentials the effortless default for urban households and hospitality businesses across Vietnam.'
                    : 'Trở thành lựa chọn mặc định cho nhu yếu phẩm giảm nhựa tại các hộ gia đình đô thị và hệ thống khách sạn tại Việt Nam.'}
                </p>
              </div>
              <div className="bg-white rounded-[20px] p-6 border border-[#2D4739]/14">
                <h2 className="font-display text-xl font-bold text-[#2D4739] mb-2">
                  {lang === 'en' ? 'Mission' : 'Sứ mệnh'}
                </h2>
                <p className="text-sm text-[#58635D] leading-relaxed">
                  {lang === 'en'
                    ? 'Deliver honestly labeled bamboo products on convenient 1-, 2-, and 3-month subscription schedules at everyday prices.'
                    : 'Cung cấp sản phẩm tre ghi nhãn trung thực qua mô hình giao định kỳ tiện lợi với mức giá hợp lý cho đời sống hằng ngày.'}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Core Values: Green, Easy, Honest */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreValues.map((val) => (
              <div
                key={val.name}
                className="bg-white rounded-[20px] p-7 border border-[#2D4739]/14"
              >
                <div className="font-display text-2xl font-bold text-[#2D4739] mb-2">
                  {val.name}
                </div>
                <p className="text-sm text-[#58635D] leading-relaxed">
                  {lang === 'en' ? val.descEn : val.descVi}
                </p>
              </div>
            ))}
          </div>

          {/* Management Team (4 Members from Section 2.1) */}
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#2D4739]">
                {lang === 'en' ? 'Management Team' : 'Đội Ngũ Quản Lý GreenNest'}
              </h2>
              <p className="text-sm text-[#58635D] mt-1">
                {lang === 'en'
                  ? 'Four co-founders leading executive strategy, operations, brand marketing, and e-commerce technology.'
                  : 'Đội ngũ 4 thành viên điều hành trực tiếp các mảng chiến lược, vận hành, marketing và công nghệ.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.name}
                  className="bg-white rounded-[20px] p-6 border border-[#2D4739]/14 space-y-2.5"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[#4A6B3E]">
                    {member.role}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#2D4739]">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#1F2622]">
                    {lang === 'en' ? member.focusEn : member.focusVi}
                  </div>
                  <p className="text-xs text-[#58635D] leading-relaxed pt-1">
                    {lang === 'en' ? member.bioEn : member.bioVi}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 6-Color Brand Palette & Font Spec (Section 3.1) */}
          <div className="bg-white rounded-[24px] p-7 sm:p-9 border border-[#2D4739]/14 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739]">
                  {lang === 'en'
                    ? 'Brand Identity System (6 Colors · Lexend & Nunito)'
                    : 'Hệ Thống Nhận Diện (Bảng 6 Màu · Font Lexend & Nunito)'}
                </h2>
                <p className="text-sm text-[#58635D] mt-1">
                  {lang === 'en'
                    ? 'WCAG 2.1 contrast-verified palette applied across storefront, Smile Box packaging, and B2B Hotel Kits.'
                    : 'Bảng màu chuẩn WCAG 2.1 dùng đồng bộ trên website, bao bì Smile Box và ấn phẩm truyền thông.'}
                </p>
              </div>
              <div className="text-xs text-[#58635D]">
                Headings: <strong className="text-[#2D4739]">Lexend</strong> · Body:{' '}
                <strong className="text-[#2D4739]">Nunito</strong>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {BRAND_COLORS.map((c) => (
                <div
                  key={c.hex}
                  className="rounded-xl border border-[#2D4739]/14 overflow-hidden bg-[#F5F2EB]"
                >
                  <div className="h-16 w-full" style={{ backgroundColor: c.hex }} />
                  <div className="p-3">
                    <div className="font-bold text-xs text-[#1F2622]">{c.name}</div>
                    <div className="font-mono-tech text-[11px] text-[#58635D]">{c.hex}</div>
                    <div className="text-[11px] text-[#58635D] mt-1">
                      {lang === 'en' ? c.roleEn : c.roleVi}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Logo Showcase & Download Kit */}
      <LogoShowcaseSection lang={lang} />
    </div>
  );
};
