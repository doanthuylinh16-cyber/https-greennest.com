import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, PhoneCall, Send, X } from 'lucide-react';
import { InquiryCategory, Language } from '../data/greennestData';

interface ContactWidgetProps {
  lang: Language;
  onNavigateToBusiness: () => void;
  onSubmitInquiry: (payload: {
    category: InquiryCategory;
    customerName: string;
    phone: string;
    topic: string;
    message: string;
    orderId?: string;
  }) => Promise<string>;
}

const TOPICS_VI = [
  'Tư vấn Smile Box & Gói định kỳ',
  'Báo giá B2B & Hotel Kit 12 tháng',
  'Điểm thưởng xanh & Chính sách giao hàng',
  'Khác',
];

const TOPICS_EN = [
  'Smile Box & 3-Month Subscription Advice',
  'B2B & 12-Month Hotel Kit Quote',
  'Green Points & Shipping Policy',
  'Other',
];

export const ContactWidget: React.FC<ContactWidgetProps> = ({
  lang,
  onNavigateToBusiness,
  onSubmitInquiry,
}) => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'form' | 'chat'>('form');
  const [category, setCategory] = useState<InquiryCategory>('sdt');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(TOPICS_VI[0]);
  const [message, setMessage] = useState('');
  const [orderId, setOrderId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentId, setSentId] = useState<string | null>(null);

  const topics = lang === 'en' ? TOPICS_EN : TOPICS_VI;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || phone.trim().length < 6) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter a valid phone number (min 6 characters).'
          : 'Vui lòng nhập số điện thoại hợp lệ (tối thiểu 6 ký tự).',
      );
      return;
    }
    if (category === 'qa' && !message.trim()) {
      setErrorMsg(
        lang === 'en' ? 'Please enter your question.' : 'Vui lòng nhập câu hỏi của bạn.',
      );
      return;
    }
    if (category === 'cancel' && !orderId.trim()) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter your Order ID (e.g. GN-697210).'
          : 'Vui lòng nhập mã đơn hàng cần hủy (VD: GN-697210).',
      );
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    try {
      const resolvedTopic =
        category === 'sdt'
          ? topic
          : category === 'cancel'
            ? `Yêu cầu hủy đơn ${orderId.trim().toUpperCase()}`
            : customerName.trim() || (lang === 'en' ? 'Customer Q&A' : 'Hỏi đáp khách hàng');

      const resolvedMessage =
        category === 'sdt'
          ? `Thông tin cần nhận: ${topic}${message.trim() ? ` · ${message.trim()}` : ''}`
          : category === 'cancel'
            ? `Khách hàng yêu cầu hủy đơn ${orderId.trim().toUpperCase()}${
                message.trim() ? ` · Lý do: ${message.trim()}` : ''
              }`
            : message.trim();

      const id = await onSubmitInquiry({
        category,
        customerName:
          customerName.trim() ||
          (category === 'sdt'
            ? 'Khách nhận thông tin qua SĐT'
            : category === 'cancel'
              ? 'Khách yêu cầu hủy đơn'
              : 'Khách hỏi đáp'),
        phone: phone.trim(),
        topic: resolvedTopic,
        message: resolvedMessage,
        orderId: category === 'cancel' ? orderId.trim().toUpperCase() : '',
      });
      setSentId(id);
      setCustomerName('');
      setPhone('');
      setMessage('');
      setOrderId('');
    } catch {
      setErrorMsg(
        lang === 'en'
          ? 'Could not send request. Please try again.'
          : 'Không gửi được yêu cầu. Vui lòng thử lại.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-80 sm:w-[360px] bg-white rounded-2xl border border-[#2D4739]/18 shadow-2xl overflow-hidden">
          <div className="px-4 py-3 bg-[#2D4739] text-white flex items-center justify-between">
            <span className="font-display font-bold text-sm">
              {lang === 'en' ? 'GreenNest Q&A & Support' : 'Hỏi đáp & Hỗ trợ GreenNest'}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white cursor-pointer"
              aria-label="Close support widget"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3">
            {/* Switch Form vs Chat */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EAE4D7] text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode('form');
                  setSentId(null);
                }}
                className={`py-1.5 rounded-lg cursor-pointer transition-colors ${
                  mode === 'form' ? 'bg-white text-[#2D4739] shadow-xs' : 'text-[#58635D]'
                }`}
              >
                {lang === 'en' ? 'Q&A & Phone' : 'Hỏi đáp & SĐT'}
              </button>
              <button
                type="button"
                onClick={() => setMode('chat')}
                className={`py-1.5 rounded-lg cursor-pointer transition-colors ${
                  mode === 'chat' ? 'bg-white text-[#2D4739] shadow-xs' : 'text-[#58635D]'
                }`}
              >
                Zalo / Messenger
              </button>
            </div>

            {mode === 'form' ? (
              sentId ? (
                <div className="py-4 text-center space-y-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#2D4739]/10 text-[#2D4739] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="font-mono-tech text-[11px] font-bold text-[#4A6B3E]">
                    {sentId}
                  </div>
                  <p className="text-xs font-semibold text-[#2D4739]">
                    {lang === 'en'
                      ? 'Sent! Our team will contact you shortly.'
                      : 'Đã gửi thành công tới Hộp thư Quản trị GreenNest!'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSentId(null)}
                    className="px-4 py-1.5 rounded-full border border-[#2D4739]/25 text-xs font-semibold text-[#2D4739] cursor-pointer"
                  >
                    {lang === 'en' ? 'Send another request' : 'Gửi thêm yêu cầu'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="flex gap-1.5 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setCategory('sdt')}
                      className={`flex-1 py-1.5 px-2 rounded-lg border cursor-pointer ${
                        category === 'sdt'
                          ? 'bg-[#2D4739] text-white border-[#2D4739]'
                          : 'bg-[#F5F2EB] text-[#58635D] border-[#2D4739]/14'
                      }`}
                    >
                      {lang === 'en' ? 'Callback' : 'SĐT nhận tin'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCategory('qa')}
                      className={`flex-1 py-1.5 px-2 rounded-lg border cursor-pointer ${
                        category === 'qa'
                          ? 'bg-[#2D4739] text-white border-[#2D4739]'
                          : 'bg-[#F5F2EB] text-[#58635D] border-[#2D4739]/14'
                      }`}
                    >
                      {lang === 'en' ? 'Ask Q&A' : 'Đặt câu hỏi'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCategory('cancel')}
                      className={`flex-1 py-1.5 px-2 rounded-lg border cursor-pointer ${
                        category === 'cancel'
                          ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                          : 'bg-[#F5F2EB] text-[#58635D] border-[#2D4739]/14'
                      }`}
                    >
                      {lang === 'en' ? 'Cancel Order' : 'Hủy đơn'}
                    </button>
                  </div>

                  {category === 'cancel' && (
                    <input
                      type="text"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      placeholder={lang === 'en' ? 'Order ID (e.g. GN-697210)' : 'Mã đơn (VD: GN-697210)'}
                      className="w-full px-3 py-2 rounded-lg border border-[#2D4739]/18 bg-[#F5F2EB]/60 text-xs"
                    />
                  )}

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={lang === 'en' ? 'Phone number *' : 'Số điện thoại liên hệ *'}
                    className="w-full px-3 py-2 rounded-lg border border-[#2D4739]/18 bg-white text-xs"
                  />

                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={
                      lang === 'en' ? 'Your name (optional)' : 'Tên của bạn (không bắt buộc)'
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#2D4739]/18 bg-white text-xs"
                  />

                  {category === 'sdt' && (
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#2D4739]/18 bg-white text-xs"
                    >
                      {topics.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  )}

                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      category === 'qa'
                        ? lang === 'en'
                          ? 'Enter your question...'
                          : 'Nhập nội dung câu hỏi...'
                        : category === 'cancel'
                          ? lang === 'en'
                            ? 'Reason for cancellation...'
                            : 'Lý do yêu cầu hủy đơn...'
                          : lang === 'en'
                            ? 'Extra note (optional)...'
                            : 'Ghi chú thêm (không bắt buộc)...'
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#2D4739]/18 bg-white text-xs resize-none"
                  />

                  {errorMsg && (
                    <p className="text-[11px] font-semibold text-[#9E2A2B]">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#2D4739] text-white text-xs font-semibold hover:bg-[#4A6B3E] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {submitting
                        ? lang === 'en'
                          ? 'Sending...'
                          : 'Đang gửi...'
                        : lang === 'en'
                          ? 'Submit Request'
                          : 'Gửi thông tin'}
                    </span>
                  </button>
                </form>
              )
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-[#58635D] leading-relaxed">
                  {lang === 'en'
                    ? 'Ask about Smile Box 3-month plans, Green Points, or B2B Hotel Kit mockups.'
                    : 'Tư vấn gói Smile Box 3 tháng, Điểm xanh hoặc nhận mockup khắc logo B2B.'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="https://zalo.me"
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 px-3 rounded-lg bg-[#2D4739] text-white text-xs font-semibold text-center hover:bg-[#4A6B3E] transition-colors"
                  >
                    Zalo OA
                  </a>
                  <a
                    href="https://m.me"
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 px-3 rounded-lg border border-[#2D4739] text-[#2D4739] text-xs font-semibold text-center hover:bg-[#2D4739] hover:text-white transition-colors"
                  >
                    Messenger
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigateToBusiness();
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-[#EAE4D7] text-[#2D4739] text-xs font-semibold hover:bg-[#DFD6C3] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Request B2B Laser Mockup →' : 'Nhận mockup khắc logo B2B →'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#2D4739] text-white text-xs font-semibold shadow-lg hover:bg-[#4A6B3E] transition-colors cursor-pointer"
        aria-label="Hỏi đáp & Hỗ trợ Zalo / Messenger"
      >
        <PhoneCall className="w-4 h-4" aria-hidden="true" />
        <span>{lang === 'en' ? 'Q&A · Zalo / Chat' : 'Hỏi đáp · Zalo / SĐT'}</span>
        <MessageCircle className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
      </button>
    </div>
  );
};
