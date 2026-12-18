import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  CartItem,
  Language,
  PRODUCTS,
  SubscriptionCycle,
  formatVnd,
} from '../data/greennestData';

interface CartDrawerProps {
  open: boolean;
  lang: Language;
  items: CartItem[];
  greenPoints: number;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCheckout: (payload: {
    customerName: string;
    phoneOrEmail: string;
    address: string;
    pointsRedeemed: number;
    pointsEarned: number;
    finalTotal: number;
    hasSubscription: boolean;
  }) => string;
  onRequestCancel?: (orderId: string, contact: string, name: string) => Promise<void>;
}

const CYCLE_LABELS: Record<SubscriptionCycle, { en: string; vi: string }> = {
  once: { en: 'One-time purchase', vi: 'Mua lẻ một lần' },
  '1m': { en: 'Every 1 month (−10%)', vi: 'Định kỳ 1 tháng (−10%)' },
  '2m': { en: 'Every 2 months (−12%)', vi: 'Định kỳ 2 tháng (−12%)' },
  '3m': { en: 'Every 3 months (−15%)', vi: 'Định kỳ 3 tháng (−15%)' },
};

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  lang,
  items,
  greenPoints,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onRequestCancel,
}) => {
  const [redeemPoints, setRedeemPoints] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [lastContact, setLastContact] = useState('');
  const [lastName, setLastName] = useState('');
  const [cancelRequested, setCancelRequested] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const hasSubscription = items.some((item) => item.cycle !== 'once');

  // Policy: Subscriptions = free shipping on all orders; Retail = free from 200,000đ, else 20,000đ
  const shippingFee =
    items.length === 0 ? 0 : hasSubscription || subtotal >= 200000 ? 0 : 20000;

  const maxRedeemablePts = Math.min(greenPoints, Math.floor(subtotal / 20));
  const pointsUsed = redeemPoints ? maxRedeemablePts : 0;
  const pointsDiscount = pointsUsed * 20;

  const finalTotal = Math.max(0, subtotal - pointsDiscount + shippingFee);
  // Policy: 1 point per 1,000đ spent (on product subtotal after points discount)
  const pointsEarned = Math.floor(Math.max(0, subtotal - pointsDiscount) / 1000);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phoneOrEmail.trim() || !address.trim()) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter your name, contact info, and delivery address.'
          : 'Vui lòng điền đầy đủ họ tên, liên hệ và địa chỉ giao hàng.',
      );
      return;
    }
    setErrorMsg('');
    const orderId = onCheckout({
      customerName: customerName.trim(),
      phoneOrEmail: phoneOrEmail.trim(),
      address: address.trim(),
      pointsRedeemed: pointsUsed,
      pointsEarned,
      finalTotal,
      hasSubscription,
    });
    setLastContact(phoneOrEmail.trim());
    setLastName(customerName.trim());
    setConfirmedOrderId(orderId);
    setCancelRequested(false);
    setRedeemPoints(false);
    setCustomerName('');
    setPhoneOrEmail('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2622]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Shopping Cart' : 'Giỏ hàng'}
    >
      <div className="w-full max-w-md bg-[#F5F2EB] h-full flex flex-col border-l border-[#2D4739]/18 shadow-2xl">
        <div className="px-6 py-4 bg-white border-b border-[#2D4739]/14 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#2D4739]">
            {lang === 'en' ? 'Your GreenNest Cart' : 'Giỏ hàng GreenNest'}
          </h2>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrderId(null);
              setCancelRequested(false);
              onClose();
            }}
            className="p-2 rounded-full hover:bg-[#EAE4D7] text-[#1F2622] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {confirmedOrderId ? (
            <div className="bg-white rounded-2xl p-6 border border-[#2D4739]/14 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#2D4739]/10 text-[#2D4739] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="font-mono-tech text-xs font-bold text-[#4A6B3E]">
                {confirmedOrderId}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#2D4739]">
                {lang === 'en' ? 'Order Confirmed!' : 'Đặt hàng thành công!'}
              </h3>
              <p className="text-sm text-[#58635D]">
                {lang === 'en'
                  ? 'Your order has been logged in the GreenNest Store Admin and your Green Points balance has been updated.'
                  : 'Đơn hàng đã được ghi nhận trên hệ thống quản trị và Điểm thưởng xanh của bạn đã được cập nhật.'}
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrderId(null);
                    setCancelRequested(false);
                    onClose();
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#2D4739] text-white text-sm font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Continue Shopping' : 'Tiếp tục mua sắm'}
                </button>
                {onRequestCancel && !cancelRequested && (
                  <button
                    type="button"
                    onClick={async () => {
                      await onRequestCancel(confirmedOrderId, lastContact, lastName);
                      setCancelRequested(true);
                    }}
                    className="px-4 py-2 rounded-full border border-[#9E2A2B]/30 text-[#9E2A2B] text-xs font-semibold hover:bg-[#9E2A2B]/5 cursor-pointer"
                  >
                    {lang === 'en' ? 'Request order cancellation' : 'Yêu cầu hủy đơn hàng này'}
                  </button>
                )}
                {cancelRequested && (
                  <p className="text-xs font-semibold text-[#9E2A2B]">
                    {lang === 'en'
                      ? 'Cancellation request sent to Store Admin.'
                      : 'Đã gửi yêu cầu hủy đơn tới Cổng Quản Lý.'}
                  </p>
                )}
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border border-[#2D4739]/12 text-center space-y-3">
              <p className="text-sm text-[#58635D]">
                {lang === 'en'
                  ? 'Your cart is empty. Try the Smile Box 3-month subscription for 84.150đ with free shipping.'
                  : 'Giỏ hàng đang trống. Hãy thử Smile Box gói 3 tháng chỉ 84.150đ và miễn phí giao hàng.'}
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => {
                  const product = PRODUCTS.find((p) => p.id === item.productId);
                  if (!product) return null;
                  return (
                    <div
                      key={item.key}
                      className="bg-white rounded-xl p-4 border border-[#2D4739]/14 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-display font-bold text-sm text-[#2D4739]">
                            {lang === 'en' ? product.nameEn : product.nameVi}
                          </div>
                          {item.variant && (
                            <div className="text-xs text-[#58635D]">{item.variant}</div>
                          )}
                          <div className="text-xs font-semibold text-[#4A6B3E] mt-0.5">
                            {lang === 'en'
                              ? CYCLE_LABELS[item.cycle].en
                              : CYCLE_LABELS[item.cycle].vi}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[#58635D] hover:text-[#9E2A2B] p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#2D4739]/10">
                        <div className="inline-flex items-center border border-[#2D4739]/20 rounded-full">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-1.5 text-[#2D4739] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-1.5 text-[#2D4739] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="font-bold text-sm text-[#2D4739] tabular-nums">
                          {formatVnd(item.unitPrice * item.quantity)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Shipping & Green Points Summary */}
              <div className="bg-white rounded-xl p-4 border border-dashed border-[#C8A97E] space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#58635D]">
                    {lang === 'en' ? 'Subtotal' : 'Tạm tính'}
                  </span>
                  <span className="font-semibold tabular-nums">{formatVnd(subtotal)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#58635D]">
                    {lang === 'en' ? 'Shipping' : 'Phí giao hàng'}
                  </span>
                  <span className="font-semibold text-[#2D4739] tabular-nums">
                    {shippingFee === 0
                      ? lang === 'en'
                        ? 'FREE'
                        : 'Miễn phí'
                      : formatVnd(shippingFee)}
                  </span>
                </div>
                <p className="text-[11px] text-[#58635D]">
                  {hasSubscription
                    ? lang === 'en'
                      ? 'Free shipping applied (Subscription order).'
                      : 'Miễn phí giao hàng cho mọi đơn gói định kỳ.'
                    : subtotal >= 200000
                      ? lang === 'en'
                        ? 'Free shipping applied (Retail order ≥ 200.000đ).'
                        : 'Miễn phí giao hàng (Đơn lẻ từ 200.000đ).'
                      : lang === 'en'
                        ? 'Retail under 200.000đ: 20.000đ shipping. Add a subscription for free shipping.'
                        : 'Đơn lẻ dưới 200.000đ phí ship 20.000đ. Chọn gói định kỳ để được miễn phí.'}
                </p>

                {greenPoints > 0 && (
                  <label className="flex items-center justify-between pt-2 border-t border-[#2D4739]/10 cursor-pointer">
                    <span className="text-xs font-semibold text-[#2D4739]">
                      {lang === 'en'
                        ? `Redeem ${maxRedeemablePts} Green Points (−${formatVnd(maxRedeemablePts * 20)})`
                        : `Dùng ${maxRedeemablePts} Điểm xanh (−${formatVnd(maxRedeemablePts * 20)})`}
                    </span>
                    <input
                      type="checkbox"
                      checked={redeemPoints}
                      onChange={(e) => setRedeemPoints(e.target.checked)}
                      className="accent-[#2D4739] w-4 h-4"
                    />
                  </label>
                )}

                <div className="flex justify-between pt-2 border-t border-[#2D4739]/14 font-bold text-base text-[#2D4739]">
                  <span>{lang === 'en' ? 'Total' : 'Tổng thanh toán'}</span>
                  <span className="tabular-nums">{formatVnd(finalTotal)}</span>
                </div>

                <div className="text-xs font-semibold text-[#4A6B3E] tabular-nums">
                  {lang === 'en'
                    ? `You will earn +${pointsEarned} Green Points (${formatVnd(pointsEarned * 20)} off next order)`
                    : `Tích thêm +${pointsEarned} Điểm xanh (giảm ${formatVnd(pointsEarned * 20)} đơn sau)`}
                </div>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-3">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'en' ? 'Full name' : 'Họ và tên'}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-white text-sm"
                />
                <input
                  type="text"
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder={lang === 'en' ? 'Phone or Email' : 'Số điện thoại hoặc Email'}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-white text-sm"
                />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={lang === 'en' ? 'Delivery address (Hanoi / Nationwide)' : 'Địa chỉ nhận hàng'}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#2D4739]/18 bg-white text-sm"
                />
                {errorMsg && (
                  <p className="text-xs font-semibold text-[#9E2A2B]">{errorMsg}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-full bg-[#2D4739] text-white text-sm font-semibold hover:bg-[#4A6B3E] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Place Order' : 'Xác nhận đặt hàng'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
