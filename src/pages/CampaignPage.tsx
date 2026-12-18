import React, { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import {
  CAMPAIGN_WEEKS,
  Language,
  SubscriptionCycle,
  formatVnd,
} from '../data/greennestData';

interface CampaignPageProps {
  lang: Language;
  onQuickAdd: (productId: string, cycle: SubscriptionCycle, variant?: string) => void;
}

export const CampaignPage: React.FC<CampaignPageProps> = ({ lang, onQuickAdd }) => {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [variant, setVariant] = useState('4 Adult Brushes');
  const [submitted, setSubmitted] = useState(false);
  const [err, setErr] = useState('');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) {
      setErr(
        lang === 'en'
          ? 'Please enter your name and email or phone.'
          : 'Vui lòng nhập họ tên và email hoặc số điện thoại.',
      );
      return;
    }
    setErr('');
    setSubmitted(true);
  };

  return (
    <div className="py-14 lg:py-20">
      <div className="max-w-[1180px] mx-auto px-6 space-y-16">
        {/* Campaign Hero + Offer Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#4A6B3E]">
                {lang === 'en'
                  ? '4-Week Digital Campaign · #SmallGreenSteps'
                  : 'Chiến dịch 4 tuần · #SmallGreenSteps'}
              </span>
              <h1 className="font-display text-[clamp(2.2rem,3.8vw,3.2rem)] font-bold text-[#2D4739] leading-[1.15] mt-3 mb-4">
                {lang === 'en'
                  ? 'Small Green Steps – 4 Weeks of Less Plastic with GreenNest'
                  : 'Small Green Steps – 4 tuần bớt nhựa cùng GreenNest'}
              </h1>
              <p className="text-base text-[#58635D] leading-relaxed max-w-xl">
                {lang === 'en'
                  ? 'One small step each week—starting with the GreenNest Smile Box. Target: 100 Smile Box subscriptions and 50.000 views in 4 weeks across Hanoi and Ho Chi Minh City.'
                  : 'Mỗi tuần một bước nhỏ, bắt đầu từ hộp bàn chải tre Smile Box. Mục tiêu 4 tuần: 100 lượt đăng ký Smile Box gói định kỳ và 50.000 lượt xem.'}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2D4739]/14">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739] tabular-nums">
                  84.150đ
                </div>
                <div className="text-xs text-[#58635D] mt-1">
                  {lang === 'en' ? 'Smile Box 3-month (−15%)' : 'Smile Box gói 3 tháng (−15%)'}
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739] tabular-nums">
                  100
                </div>
                <div className="text-xs text-[#58635D] mt-1">
                  {lang === 'en' ? 'Target subscriptions' : 'Mục tiêu lượt đăng ký'}
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739] tabular-nums">
                  50.000
                </div>
                <div className="text-xs text-[#58635D] mt-1">
                  {lang === 'en' ? 'Campaign reach target' : 'Mục tiêu lượt xem'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#2D4739] text-[#F5F2EB] rounded-[28px] p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C8A97E]">
                {lang === 'en' ? 'Campaign Hero Offer' : 'Ưu đãi chiến dịch'}
              </span>
              <h2 className="font-display text-3xl font-bold text-white mt-2 mb-3">
                Smile Box · 3-Month Plan
              </h2>
              <div className="flex items-baseline gap-3 mb-4 tabular-nums">
                <span className="text-3xl font-bold text-[#C8A97E]">84.150đ</span>
                <span className="text-sm line-through text-[#F5F2EB]/60">99.000đ</span>
                <span className="text-xs font-semibold text-white">−15%</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#F5F2EB]/90">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#C8A97E] mt-0.5 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? '~21.000đ per bamboo brush (4 brushes/box)'
                      : 'Chỉ ~21.000đ/cây (4 bàn chải tre/hộp)'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#C8A97E] mt-0.5 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Free shipping on all subscription orders'
                      : 'Miễn phí giao hàng mọi đơn định kỳ'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#C8A97E] mt-0.5 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Earns 84 Green Points (1.680đ off next order)'
                      : 'Tích 84 điểm xanh (giảm 1.680đ đơn sau)'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#C8A97E] mt-0.5 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Week 2–3 gifts: Bamboo Swabs box or Shampoo Bar sample'
                      : 'Quà tuần 2–3: Hộp tăm bông tre hoặc mẫu dầu gội bánh'}
                  </span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                onQuickAdd(
                  'smile-box',
                  '3m',
                  lang === 'en' ? '4 Adult Brushes' : '4 Bàn chải người lớn',
                )
              }
              className="mt-6 w-full py-3.5 px-6 rounded-full bg-[#C8A97E] text-[#1F2622] text-sm font-bold hover:bg-white transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Subscribe Smile Box (84.150đ)' : 'Đăng ký Smile Box (84.150đ)'}
            </button>
          </div>
        </div>

        {/* Exact 4-Week Schedule Table matching Section 3.3d */}
        <div className="bg-white rounded-[24px] p-7 sm:p-10 border border-[#2D4739]/14">
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739]">
              {lang === 'en'
                ? '4-Week Campaign Schedule'
                : 'Lịch Trình Chiến Dịch 4 Tuần'}
            </h2>
            <p className="text-sm text-[#58635D] mt-1">
              {lang === 'en'
                ? 'Every week directs back to Smile Box; Bamboo Cotton Swabs and Shampoo Bar serve as bonus gifts or samples.'
                : 'Mỗi tuần đều dẫn về Smile Box; tăm bông tre và dầu gội bánh là quà tặng kèm trải nghiệm.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#2D4739]/20 text-xs font-bold uppercase tracking-wider text-[#58635D]">
                  <th className="py-3 pr-4">{lang === 'en' ? 'Week' : 'Tuần'}</th>
                  <th className="py-3 px-4">{lang === 'en' ? 'Activity' : 'Hoạt động'}</th>
                  <th className="py-3 px-4">{lang === 'en' ? 'Channels' : 'Kênh'}</th>
                  <th className="py-3 px-4 text-right">{lang === 'en' ? 'Budget' : 'Ngân sách'}</th>
                  <th className="py-3 pl-4">{lang === 'en' ? 'KPI Target' : 'KPI'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D4739]/10 text-sm">
                {CAMPAIGN_WEEKS.map((row) => (
                  <tr key={row.week} className="hover:bg-[#F5F2EB]/60">
                    <td className="py-4 pr-4 font-bold text-[#2D4739] tabular-nums whitespace-nowrap">
                      {lang === 'en' ? `Week ${row.week}` : `Tuần ${row.week}`}
                    </td>
                    <td className="py-4 px-4 font-medium text-[#1F2622]">
                      {lang === 'en' ? row.activityEn : row.activityVi}
                    </td>
                    <td className="py-4 px-4 text-[#58635D]">{row.channel}</td>
                    <td className="py-4 px-4 text-right font-semibold tabular-nums text-[#2D4739]">
                      {formatVnd(row.budgetVnd)}
                    </td>
                    <td className="py-4 pl-4 text-[#4A6B3E] font-semibold tabular-nums">
                      {lang === 'en' ? row.kpiEn : row.kpiVi}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#F5F2EB] font-bold text-[#2D4739]">
                  <td className="py-3.5 pr-4">{lang === 'en' ? 'Total' : 'Tổng'}</td>
                  <td className="py-3.5 px-4" colSpan={2}>
                    {lang === 'en'
                      ? '4-week Smile Box subscription launch'
                      : 'Tổng kết chiến dịch 4 tuần Smile Box'}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums">5.000.000đ</td>
                  <td className="py-3.5 pl-4 tabular-nums">
                    {lang === 'en'
                      ? '50.000 views · 100 subscriptions'
                      : '50.000 lượt xem · 100 đăng ký'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Campaign Registration Form */}
        <div className="bg-[#2D4739] text-[#F5F2EB] rounded-[28px] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C8A97E]">
              #SmallGreenSteps
            </span>
            <h2 className="font-display text-3xl font-bold text-white">
              {lang === 'en'
                ? 'Join the 4-Week Plastic-Reducing Challenge'
                : 'Đăng ký tham gia thử thách 4 tuần bớt nhựa'}
            </h2>
            <p className="text-sm text-[#F5F2EB]/85 leading-relaxed">
              {lang === 'en'
                ? 'Reserve your Smile Box 3-month subscription (84.150đ, free shipping) and receive weekly reminders plus #SmallGreenSteps Green Points rewards.'
                : 'Đăng ký nhận ưu đãi Smile Box gói 3 tháng (84.150đ, freeship) cùng lịch nhắc thay bàn chải và thưởng điểm xanh mỗi tuần.'}
            </p>
          </div>

          <div className="lg:col-span-6 bg-white text-[#1F2622] rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-4 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#2D4739] mx-auto" />
                <h3 className="font-display text-2xl font-bold text-[#2D4739]">
                  {lang === 'en' ? 'Welcome to Small Green Steps!' : 'Đăng ký thành công!'}
                </h3>
                <p className="text-sm text-[#58635D]">
                  {lang === 'en'
                    ? 'We have reserved your Smile Box 3-month launch code and sent instructions to your contact.'
                    : 'GreenNest đã ghi nhận thông tin tham gia chiến dịch và gửi hướng dẫn nhận quà tuần tới bạn.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2 rounded-full border border-[#2D4739] text-[#2D4739] text-xs font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Register another person' : 'Đăng ký thêm'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleJoin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'en' ? 'Your Name' : 'Họ và tên'}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'en' ? 'Minh Thu' : 'Minh Thư'}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'en' ? 'Email or Zalo Phone' : 'Email hoặc SĐT Zalo'}
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="minhthu@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {lang === 'en' ? 'Smile Box Configuration' : 'Lựa chọn hộp Smile Box'}
                  </label>
                  <select
                    value={variant}
                    onChange={(e) => setVariant(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB] text-sm"
                  >
                    <option value="4 Adult Brushes">
                      {lang === 'en'
                        ? '4 Adult Bamboo Brushes (84.150đ / 3 months)'
                        : '4 Bàn chải người lớn (84.150đ / 3 tháng)'}
                    </option>
                    <option value="2 Adult + 2 Kids Brushes">
                      {lang === 'en'
                        ? '2 Adult + 2 Kids Brushes (84.150đ / 3 months)'
                        : '2 Người lớn + 2 Trẻ em (84.150đ / 3 tháng)'}
                    </option>
                  </select>
                </div>
                {err && <p className="text-xs font-semibold text-[#9E2A2B]">{err}</p>}
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#2D4739] text-white text-sm font-semibold hover:bg-[#4A6B3E] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Join Small Green Steps' : 'Tham gia Small Green Steps'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
