import React, { useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  FileText,
  KeyRound,
  Link2,
  LogOut,
  MessageSquare,
  Package,
  PhoneCall,
  Save,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  AccessRequestRecord,
  AdminAccountRecord,
  BlogPost,
  CustomerInquiry,
  InquiryStatus,
  OWNER_ADMIN_EMAIL,
  OrderStatus,
  PRODUCTS,
  StoreOrder,
  formatVnd,
} from '../data/greennestData';
import { GreenNestLogoMark } from '../components/GreenNestLogoMark';

type AdminTab =
  | 'overview'
  | 'orders'
  | 'inquiries'
  | 'products'
  | 'blog'
  | 'access'
  | 'accounts';

const REPLY_TEMPLATES: { id: string; label: string; text: string }[] = [
  {
    id: 'smile-box',
    label: 'Smile Box 3 tháng',
    text: 'Chào bạn, GreenNest Smile Box gồm 4 bàn chải tre (chọn 4 người lớn hoặc 2 người lớn + 2 trẻ em). Gói định kỳ 3 tháng giảm 15% chỉ còn 84.150đ/hộp (~21.000đ/cây, gần bằng P/S Bamboo Salt), được miễn phí giao hàng và tích 84 Điểm xanh (1.680đ cho đơn sau) ạ!',
  },
  {
    id: 'shipping-points',
    label: 'Điểm xanh & Ship',
    text: 'Chào bạn, mọi đơn gói định kỳ tại GreenNest đều được miễn phí giao hàng; đơn lẻ miễn phí từ 200.000đ (dưới 200.000đ phí ship 20.000đ). Mỗi 1.000đ chi tiêu bạn tích 1 Điểm xanh (= 20đ giảm cho đơn tiếp theo) ạ.',
  },
  {
    id: 'b2b-hotel',
    label: 'Báo giá B2B & Hotel Kit',
    text: 'Chào anh/chị, bàn chải tre khắc laser logo nhận từ 100 cây: 26.000đ/cây (100–299), 21.000đ/cây (300–999), 16.000đ/cây (1.000+). Riêng GreenNest Hotel Kit giao mỗi 3 tháng theo hợp đồng 12 tháng được giảm thêm 5%, tặng mockup miễn phí và giao 10–14 ngày ạ.',
  },
  {
    id: 'material-care',
    label: 'Chất liệu & Cách xử lý',
    text: 'Chào bạn, bàn chải GreenNest giảm nhựa với tay cầm tre và hộp giấy tái chế không nhựa, phần lông là nylon mềm để đảm bảo độ bền và làm sạch. Sau 3 tháng dùng, bạn chỉ cần rút bỏ lông nylon trước khi ủ phân tay cầm tre và bảo quản nơi khô ráo ạ.',
  },
  {
    id: 'cancel-support',
    label: 'Xác nhận hỗ trợ hủy đơn',
    text: 'GreenNest đã tiếp nhận và xử lý yêu cầu hủy đơn của bạn. Nếu cần đổi sang gói Smile Box khác hoặc đặt lại sau, bạn nhắn lại cho tụi mình bất kỳ lúc nào nhé!',
  },
];

const ORDER_NOTE_CHIPS = [
  'Đã gọi xác nhận đơn với khách',
  'Đã gửi mockup khắc laser miễn phí',
  'Đã bàn giao đơn vị vận chuyển',
  'Khách xác nhận hủy đơn',
];

interface AdminPageProps {
  user: User | null;
  authLoading: boolean;
  isAuthorized: boolean;
  myAccessRequest: AccessRequestRecord | null;
  orders: StoreOrder[];
  inquiries: CustomerInquiry[];
  accessRequests: AccessRequestRecord[];
  adminAccounts: AdminAccountRecord[];
  posts: BlogPost[];
  stockState: Record<string, boolean>;
  onSignInGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSubmitAccessRequest: (note: string) => Promise<void>;
  onToggleStock: (productId: string) => Promise<void>;
  onUpdateOrder: (
    orderId: string,
    updates: { status?: OrderStatus; internalNote?: string; cancelReason?: string },
  ) => Promise<void>;
  onUpdateInquiry: (
    inquiryId: string,
    updates: { status?: InquiryStatus; adminReply?: string },
  ) => Promise<void>;
  onApproveAccess: (req: AccessRequestRecord) => Promise<void>;
  onAddAdminEmail: (email: string, displayName: string) => Promise<void>;
  onRemoveAdmin: (email: string, uid?: string) => Promise<void>;
  onBackToStorefront: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  user,
  authLoading,
  isAuthorized,
  myAccessRequest,
  orders,
  inquiries,
  accessRequests,
  adminAccounts,
  posts,
  stockState,
  onSignInGoogle,
  onSignOut,
  onSubmitAccessRequest,
  onToggleStock,
  onUpdateOrder,
  onUpdateInquiry,
  onApproveAccess,
  onAddAdminEmail,
  onRemoveAdmin,
  onBackToStorefront,
}) => {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [overviewFilter, setOverviewFilter] = useState<
    'all' | 'inquiries' | 'b2c' | 'b2b' | 'access'
  >('all');
  const [orderChannelFilter, setOrderChannelFilter] = useState<'all' | 'b2c' | 'b2b'>('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'all' | OrderStatus>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [accessNote, setAccessNote] = useState('thành viên nhóm');
  const [accessSubmitting, setAccessSubmitting] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [authError, setAuthError] = useState('');

  const originUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://greennest.app';
  const adminPublicUrl = `${originUrl}/?page=admin`;

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const pendingOrdersCount = orders.filter((o) => o.status === 'Confirmed').length;
  const activeRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalVnd, 0);
  const openInquiriesCount = inquiries.filter((i) => i.status === 'open').length;
  const pendingAccessCount = accessRequests.filter((r) => r.status === 'pending').length;
  const totalUnifiedCount = orders.length + inquiries.length + accessRequests.length;
  const totalPendingBadge = openInquiriesCount + pendingAccessCount + pendingOrdersCount;

  const unifiedFeed = useMemo(() => {
    const items: {
      id: string;
      kind: 'inquiries' | 'b2c' | 'b2b' | 'access';
      badgeLabel: string;
      badgeTone: string;
      codeTag: string;
      title: string;
      meta: string;
      detail: string;
      amount?: number;
      statusLabel: string;
      statusTone: string;
      targetTab: AdminTab;
      sortDate: string;
    }[] = [];

    for (const inq of inquiries) {
      items.push({
        id: `inq-${inq.id}`,
        kind: 'inquiries',
        badgeLabel:
          inq.category === 'sdt'
            ? 'Hỏi đáp & SĐT'
            : inq.category === 'cancel'
              ? 'Yêu cầu hủy đơn'
              : 'Câu hỏi Q&A',
        badgeTone:
          inq.category === 'cancel'
            ? 'bg-[#9E2A2B] text-white'
            : 'bg-[#2D4739] text-white',
        codeTag:
          inq.category === 'sdt' ? 'SĐT' : inq.category === 'cancel' ? 'CANCEL' : 'Q&A',
        title: inq.customerName,
        meta: `${inq.phone} · ${inq.createdAt}`,
        detail: inq.message || inq.topic,
        statusLabel:
          inq.status === 'open'
            ? 'Open'
            : inq.status === 'contacted'
              ? 'Đã liên hệ'
              : 'Đã xử lý',
        statusTone:
          inq.status === 'open'
            ? 'bg-[#C8A97E]/25 text-[#7A5B2B]'
            : 'bg-[#2D4739]/10 text-[#2D4739]',
        targetTab: 'inquiries',
        sortDate: inq.createdAt,
      });
    }

    for (const req of accessRequests) {
      items.push({
        id: `acc-${req.uid}`,
        kind: 'access',
        badgeLabel: 'Phân quyền',
        badgeTone: 'bg-[#4A6B3E] text-white',
        codeTag: 'ACCESS',
        title: req.displayName,
        meta: `${req.email} · ${req.createdAt}`,
        detail: req.note || 'Yêu cầu quyền quản lý nội bộ',
        statusLabel: req.status,
        statusTone:
          req.status === 'pending'
            ? 'bg-[#C8A97E]/25 text-[#7A5B2B]'
            : 'bg-[#EAE4D7] text-[#2D4739]',
        targetTab: 'access',
        sortDate: req.createdAt,
      });
    }

    for (const ord of orders) {
      const isB2B = ord.type.startsWith('B2B');
      items.push({
        id: `ord-${ord.id}`,
        kind: isB2B ? 'b2b' : 'b2c',
        badgeLabel: isB2B ? 'B2B' : 'B2C',
        badgeTone: 'bg-[#2D4739] text-white',
        codeTag: ord.id,
        title: ord.customer,
        meta: `${ord.contact ? `${ord.contact} · ` : ''}${ord.createdAt}`,
        detail: ord.summary,
        amount: ord.totalVnd,
        statusLabel: ord.status,
        statusTone:
          ord.status === 'Cancelled'
            ? 'bg-[#FDECEC] text-[#9E2A2B]'
            : ord.status === 'Delivered'
              ? 'bg-[#2D4739]/10 text-[#2D4739]'
              : 'bg-[#EAE4D7] text-[#2D4739]',
        targetTab: 'orders',
        sortDate: ord.createdAt,
      });
    }

    return items
      .filter((item) => overviewFilter === 'all' || item.kind === overviewFilter)
      .sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  }, [orders, inquiries, accessRequests, overviewFilter]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (orderChannelFilter === 'b2c' && !o.type.startsWith('B2C')) return false;
      if (orderChannelFilter === 'b2b' && !o.type.startsWith('B2B')) return false;
      if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
      return true;
    });
  }, [orders, orderChannelFilter, orderStatusFilter]);

  const handleCopyUnifiedTable = () => {
    const lines = unifiedFeed.map(
      (it) =>
        `[${it.badgeLabel}] ${it.codeTag} | ${it.title} (${it.meta}) | ${it.detail} | ${
          it.amount !== undefined ? formatVnd(it.amount) : '-'
        } | ${it.statusLabel}`,
    );
    copyText(lines.join('\n'), 'unified');
  };

  // --- Shared Dark Forest Green Admin Top Header ---
  const AdminTopBar = (
    <header className="sticky top-0 z-40 bg-[#2D4739] text-white border-b border-white/10">
      <div className="max-w-[1180px] mx-auto px-6 h-[60px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToStorefront}
            className="inline-flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-white/15 grid place-items-center">
              <GreenNestLogoMark
                className="w-5 h-5"
                primaryColor="#F5F2EB"
                accentColor="#C8A97E"
              />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">GreenNest</span>
          </button>
          <span className="text-white/40 hidden sm:inline">·</span>
          <span className="text-xs sm:text-sm font-medium text-[#C8A97E] truncate">
            Cổng Quản Lý Nội Bộ
          </span>
        </div>

        <button
          type="button"
          onClick={onBackToStorefront}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/20 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Về trang bán hàng</span>
        </button>
      </div>
    </header>
  );

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F5F2EB]">
        {AdminTopBar}
        <div className="max-w-lg mx-auto px-6 py-24 text-center">
          <div className="bg-white rounded-3xl p-8 border border-[#2D4739]/14 shadow-xs">
            <p className="text-sm font-semibold text-[#2D4739]">
              Đang kiểm tra phiên đăng nhập Google...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- Gate 1: Not Signed In ---
  if (!user) {
    return (
      <div className="min-h-screen bg-[#F5F2EB]">
        {AdminTopBar}
        <div className="max-w-xl mx-auto px-6 py-16">
          <div className="bg-white rounded-3xl p-8 border border-[#2D4739]/14 shadow-xs space-y-5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#2D4739]/10 text-[#2D4739] grid place-items-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#4A6B3E]">
                Cổng Quản Lý Bán Hàng · Phân Quyền Nội Bộ
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739] mt-1">
                Đăng nhập Google để truy cập
              </h1>
              <p className="text-sm text-[#58635D] mt-2 leading-relaxed">
                Khách hàng có thể mua hàng trực tiếp ở trang bán hàng public; còn trang quản lý yêu
                cầu đăng nhập Google để xem đơn hàng, SĐT khách hàng và duyệt quyền thành viên.
              </p>
            </div>

            {authError && (
              <p className="text-xs font-semibold text-[#9E2A2B] bg-[#FDECEC] p-3 rounded-xl">
                {authError}
              </p>
            )}

            <button
              type="button"
              onClick={async () => {
                setAuthError('');
                try {
                  await onSignInGoogle();
                } catch (err: unknown) {
                  const code =
                    typeof err === 'object' && err !== null && 'code' in err
                      ? String((err as { code?: unknown }).code ?? '')
                      : '';
                  const msg = err instanceof Error ? err.message : '';
                  if (code === 'auth/unauthorized-domain' || msg.includes('unauthorized-domain')) {
                    const host =
                      typeof window !== 'undefined' ? window.location.hostname : 'domain hiện tại';
                    setAuthError(
                      `Tên miền "${host}" chưa được thêm vào Authentication → Settings → Authorized domains của Firebase project operating-faculty-c6t0w.`,
                    );
                  } else {
                    setAuthError(
                      'Không thể mở cửa sổ đăng nhập Google. Vui lòng cho phép popup trên trình duyệt.',
                    );
                  }
                }
              }}
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3 rounded-full bg-[#2D4739] text-white text-sm font-semibold hover:bg-[#4A6B3E] transition-colors cursor-pointer"
            >
              <span>Đăng nhập bằng Google</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Gate 2: Signed In, Wait for Approval / Request Access ---
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#F5F2EB]">
        {AdminTopBar}
        <div className="max-w-xl mx-auto px-6 py-16">
          <div className="bg-white rounded-3xl p-8 border border-[#2D4739]/14 shadow-xs space-y-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#2D4739]/12">
              <div>
                <div className="text-xs text-[#58635D]">Tài khoản Google đang đăng nhập</div>
                <div className="font-semibold text-sm text-[#2D4739]">{user.email}</div>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#2D4739]/20 text-xs font-semibold text-[#2D4739] hover:bg-[#F5F2EB] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Đăng xuất</span>
              </button>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-2xl font-bold text-[#2D4739]">
                Yêu Cầu Cấp Quyền Truy Cập
              </h1>
              <p className="text-sm text-[#58635D]">
                Tài khoản của bạn chưa nằm trong danh sách quản trị viên GreenNest. Hãy gửi yêu
                cầu để quản trị viên ({OWNER_ADMIN_EMAIL}) phê duyệt.
              </p>
            </div>

            {myAccessRequest ? (
              <div className="rounded-2xl bg-[#F5F2EB] p-5 border border-[#2D4739]/14 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-[#4A6B3E]">
                    Trạng thái yêu cầu
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#C8A97E]/25 text-[#7A5B2B]">
                    {myAccessRequest.status === 'pending'
                      ? 'Đang chờ duyệt'
                      : myAccessRequest.status}
                  </span>
                </div>
                <p className="text-xs text-[#58635D]">
                  Ghi chú đã gửi: <strong>{myAccessRequest.note || '—'}</strong>
                </p>
                <p className="text-xs text-[#58635D]">
                  Sau khi được duyệt, bạn chỉ cần tải lại trang này để vào Cổng Quản Lý.
                </p>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setAccessSubmitting(true);
                  try {
                    await onSubmitAccessRequest(accessNote);
                  } finally {
                    setAccessSubmitting(false);
                  }
                }}
                className="space-y-3"
              >
                <label className="block text-xs font-semibold text-[#2D4739]">
                  Ghi chú vai trò trong nhóm (VD: thành viên nhóm, CMO, COO)
                </label>
                <input
                  type="text"
                  value={accessNote}
                  onChange={(e) => setAccessNote(e.target.value)}
                  placeholder="thành viên nhóm"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#2D4739]/18 bg-[#F5F2EB]/60 text-sm"
                />
                <button
                  type="submit"
                  disabled={accessSubmitting}
                  className="w-full py-3 px-6 rounded-full bg-[#2D4739] text-white text-sm font-semibold hover:bg-[#4A6B3E] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {accessSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi Yêu Cầu Quyền Truy Cập'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F2EB]">
      {AdminTopBar}

      <div className="max-w-[1180px] mx-auto px-6 py-8 space-y-6">
        {/* Hero Banner Card */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#2D4739]/14 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#4A6B3E]">
              CỔNG QUẢN LÝ BÁN HÀNG · TIẾP NHẬN ĐƠN & PHÂN QUYỀN
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2D4739] mt-1">
              Quản Lý Bán Hàng & Đơn Hàng
            </h1>
          </div>

          <div className="bg-[#FAF8F4] border border-[#2D4739]/14 rounded-2xl p-4 space-y-2 lg:max-w-[500px] w-full">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <div className="flex items-center gap-2 text-xs text-[#58635D] flex-1 min-w-0">
                <Link2 className="w-4 h-4 text-[#4A6B3E] shrink-0" />
                <span className="truncate font-mono-tech">{adminPublicUrl}</span>
              </div>
              <button
                type="button"
                onClick={() => copyText(adminPublicUrl, 'admin-hero')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D4739] text-white text-xs font-semibold hover:bg-[#4A6B3E] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                {copiedKey === 'admin-hero' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>
                  {copiedKey === 'admin-hero' ? 'Đã chép link!' : 'Sao chép link public quản lý'}
                </span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#58635D] pt-1">
              <span className="truncate">
                Link bán hàng public:{' '}
                <strong className="font-mono-tech text-[#1F2622]">{originUrl}</strong>
              </span>
              <button
                type="button"
                onClick={() => copyText(originUrl, 'shop-hero')}
                className="underline font-semibold text-[#2D4739] hover:text-[#4A6B3E] cursor-pointer shrink-0"
              >
                {copiedKey === 'shop-hero' ? 'Đã chép link bán hàng!' : 'Chép link bán hàng'}
              </button>
            </div>
          </div>
        </section>

        {/* 7-Tab Navigation Strip */}
        <div className="bg-[#EAE4D7] rounded-2xl lg:rounded-full p-1.5 border border-[#2D4739]/12 flex flex-wrap items-center gap-1">
          {[
            {
              id: 'overview' as AdminTab,
              label: `Tổng hợp yêu cầu (${totalUnifiedCount})`,
              badge: totalPendingBadge,
              icon: ClipboardList,
            },
            {
              id: 'orders' as AdminTab,
              label: `Đơn tiếp nhận (${orders.length})`,
              icon: Package,
            },
            {
              id: 'inquiries' as AdminTab,
              label: `Hỏi đáp & SĐT (${inquiries.length})`,
              badge: openInquiriesCount,
              icon: MessageSquare,
            },
            {
              id: 'products' as AdminTab,
              label: `Sản phẩm (${PRODUCTS.length})`,
              icon: FileText,
            },
            {
              id: 'blog' as AdminTab,
              label: `Bài Blog (${posts.length})`,
              icon: BookOpen,
            },
            {
              id: 'access' as AdminTab,
              label: 'Yêu cầu truy cập',
              badge: pendingAccessCount,
              icon: KeyRound,
            },
            {
              id: 'accounts' as AdminTab,
              label: `Tài khoản quản lý (${adminAccounts.length})`,
              icon: Users,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#2D4739] text-white shadow-xs'
                    : 'text-[#3E4842] hover:bg-white/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
                      active ? 'bg-white text-[#2D4739]' : 'bg-[#2D4739] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Logged-in User + Sign Out */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="text-[#58635D] font-medium">{user.email}</span>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#2D4739]/16 text-[#2D4739] font-semibold hover:bg-[#EAE4D7]/50 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Đăng xuất</span>
          </button>
        </div>

        {/* 4 KPI Cards Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#2D4739]/14 shadow-2xs">
            <div className="text-xs text-[#58635D]">Đơn mới chờ xử lý</div>
            <div className="font-display text-3xl font-bold text-[#2D4739] tabular-nums mt-1.5">
              {pendingOrdersCount}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#2D4739]/14 shadow-2xs">
            <div className="text-xs text-[#58635D]">Tổng đơn & Báo giá B2B</div>
            <div className="font-display text-3xl font-bold text-[#2D4739] tabular-nums mt-1.5">
              {orders.length}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#2D4739]/14 shadow-2xs">
            <div className="text-xs text-[#58635D]">Giá trị đơn hoạt động</div>
            <div className="font-display text-3xl font-bold text-[#2D4739] tabular-nums mt-1.5">
              {formatVnd(activeRevenue)}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#2D4739]/14 shadow-2xs">
            <div className="text-xs text-[#58635D]">Câu hỏi mới · Chờ duyệt</div>
            <div className="font-display text-3xl font-bold text-[#2D4739] tabular-nums mt-1.5">
              {openInquiriesCount} · {pendingAccessCount}
            </div>
          </div>
        </div>

        {/* TAB 1: Tổng hợp yêu cầu */}
        {tab === 'overview' && (
          <section className="bg-white rounded-3xl p-6 sm:p-7 border border-[#2D4739]/14 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D4739]">
                  Tổng Hợp Tất Cả Yêu Cầu Khách Hàng
                </h2>
                <p className="text-xs sm:text-sm text-[#58635D] mt-1">
                  Tổng hợp đầy đủ đơn B2C, báo giá B2B, yêu cầu nhận thông tin qua SĐT (Hỏi đáp) và
                  phân quyền.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyUnifiedTable}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#2D4739]/20 bg-[#FAF8F4] text-xs font-semibold text-[#2D4739] hover:bg-[#EAE4D7] transition-colors cursor-pointer"
              >
                {copiedKey === 'unified' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>
                  {copiedKey === 'unified' ? 'Đã chép bảng tổng hợp!' : 'Sao chép bảng tổng hợp'}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all' as const, label: `Tất cả (${totalUnifiedCount})` },
                { key: 'inquiries' as const, label: `Hỏi đáp & SĐT (${inquiries.length})` },
                {
                  key: 'b2c' as const,
                  label: `Đơn B2C (${orders.filter((o) => o.type.startsWith('B2C')).length})`,
                },
                {
                  key: 'b2b' as const,
                  label: `Báo giá B2B (${orders.filter((o) => o.type.startsWith('B2B')).length})`,
                },
                {
                  key: 'access' as const,
                  label: `Quyền quản lý (${accessRequests.length})`,
                },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setOverviewFilter(f.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    overviewFilter === f.key
                      ? 'bg-[#2D4739] text-white'
                      : 'bg-[#F5F2EB] text-[#58635D] hover:bg-[#EAE4D7]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {unifiedFeed.length === 0 ? (
                <p className="text-sm text-[#58635D] py-6 text-center">
                  Chưa có yêu cầu nào trong mục này.
                </p>
              ) : (
                unifiedFeed.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-[#FAF8F4] border border-[#2D4739]/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-semibold ${item.badgeTone}`}
                        >
                          {item.badgeLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white border border-[#2D4739]/15 font-mono-tech font-bold text-[#2D4739]">
                          {item.codeTag}
                        </span>
                        <span className="font-bold text-[#1F2622]">{item.title}</span>
                        <span className="text-[#58635D]">{item.meta}</span>
                      </div>
                      <p className="text-xs text-[#3E4842] truncate sm:whitespace-normal">
                        {item.detail}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      {item.amount !== undefined && (
                        <span className="font-bold text-sm text-[#1F2622] tabular-nums">
                          {formatVnd(item.amount)}
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${item.statusTone}`}
                      >
                        {item.statusLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTab(item.targetTab)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#2D4739]/18 text-xs font-semibold text-[#2D4739] hover:bg-[#2D4739] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Xử lý</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 2: Đơn tiếp nhận */}
        {tab === 'orders' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 border border-[#2D4739]/14 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-[#58635D]">Kênh:</span>
                {[
                  { id: 'all' as const, label: 'Tất cả' },
                  { id: 'b2c' as const, label: 'B2C' },
                  { id: 'b2b' as const, label: 'B2B' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setOrderChannelFilter(c.id)}
                    className={`px-3.5 py-1.5 rounded-full font-semibold cursor-pointer ${
                      orderChannelFilter === c.id
                        ? 'bg-[#2D4739] text-white'
                        : 'bg-[#F5F2EB] text-[#58635D]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-[#58635D]">Trạng thái:</span>
                <select
                  value={orderStatusFilter}
                  onChange={(e) =>
                    setOrderStatusFilter(e.target.value as 'all' | OrderStatus)
                  }
                  className="px-3 py-1.5 rounded-xl border border-[#2D4739]/18 bg-[#FAF8F4] font-semibold text-[#2D4739]"
                >
                  <option value="all">Tất cả</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Mockup Sent">Mockup Sent</option>
                  <option value="In Production">In Production</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {filteredOrders.map((order) => {
              const draft = noteDrafts[order.id] ?? order.internalNote ?? '';
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl p-6 border border-[#2D4739]/14 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F5F2EB] border border-[#2D4739]/15 font-mono-tech font-bold text-[#2D4739]">
                          {order.id}
                        </span>
                        <span className="font-semibold text-[#4A6B3E]">{order.type}</span>
                        <span className="text-[#58635D] tabular-nums">{order.createdAt}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#1F2622]">
                        {order.customer}
                      </h3>
                      <p className="text-xs text-[#58635D]">
                        Liên hệ: <strong className="text-[#1F2622]">{order.contact || '—'}</strong> ·
                        Địa chỉ: <strong className="text-[#1F2622]">{order.address || '—'}</strong>
                      </p>
                    </div>

                    <div className="text-right space-y-1.5">
                      <div className="font-display text-2xl font-bold text-[#2D4739] tabular-nums">
                        {formatVnd(order.totalVnd)}
                      </div>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrder(order.id, {
                            status: e.target.value as OrderStatus,
                            cancelReason:
                              e.target.value === 'Cancelled' && !order.cancelReason
                                ? 'Khách hàng yêu cầu hủy đơn'
                                : order.cancelReason,
                          })
                        }
                        className="px-3 py-1.5 rounded-xl border border-[#2D4739]/20 bg-[#F5F2EB] text-xs font-semibold text-[#2D4739]"
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Mockup Sent">Mockup Sent</option>
                        <option value="In Production">In Production</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  <div className="text-xs text-[#3E4842]">
                    <span className="font-semibold text-[#1F2622]">Chi tiết đơn:</span>{' '}
                    {order.summary}
                  </div>

                  {order.status === 'Cancelled' && (
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FDECEC] border border-[#9E2A2B]/15 text-xs font-semibold text-[#9E2A2B]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Đơn đã hủy · {order.cancelReason || 'Khách hàng yêu cầu hủy đơn'}
                      </span>
                    </div>
                  )}

                  <div className="space-y-2 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[#58635D]">Điền nhanh:</span>
                      {ORDER_NOTE_CHIPS.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() =>
                            setNoteDrafts((prev) => ({ ...prev, [order.id]: chip }))
                          }
                          className="px-2.5 py-1 rounded-full bg-[#F5F2EB] border border-[#2D4739]/14 text-[11px] font-medium text-[#2D4739] hover:bg-[#EAE4D7] transition-colors cursor-pointer"
                        >
                          + {chip}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={draft}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [order.id]: e.target.value }))
                        }
                        placeholder="Ghi chú nội bộ (mã vận đơn, tình trạng gửi mockup...)"
                        className="flex-1 px-4 py-2 rounded-xl border border-[#2D4739]/16 bg-[#FAF8F4] text-xs"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          await onUpdateOrder(order.id, { internalNote: draft });
                          setCopiedKey(`note-${order.id}`);
                          setTimeout(() => setCopiedKey(null), 1800);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#2D4739]/22 bg-white text-xs font-semibold text-[#2D4739] hover:bg-[#2D4739] hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>
                          {copiedKey === `note-${order.id}` ? 'Đã lưu!' : 'Lưu ghi chú'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: Hỏi đáp & SĐT */}
        {tab === 'inquiries' && (
          <section className="bg-white rounded-3xl p-6 sm:p-7 border border-[#2D4739]/14 space-y-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D4739]">
                Hộp Thư Hỏi Đáp & SĐT Nhận Thông Tin
              </h2>
              <p className="text-xs sm:text-sm text-[#58635D] mt-1">
                Số điện thoại và câu hỏi khách hàng gửi từ mục Hỏi đáp trên website hiển thị tại đây.
              </p>
            </div>

            {/* Quick Consultation Reply Templates Library */}
            <div className="rounded-2xl bg-[#F5F2EB] border border-[#2D4739]/14 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2D4739]">
                  Mẫu tin nhắn tư vấn khách hàng (bấm để chép hoặc điền vào từng phiếu bên dưới)
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {REPLY_TEMPLATES.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="rounded-xl bg-white border border-[#2D4739]/12 p-3 flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#2D4739]">{tpl.label}</span>
                        <button
                          type="button"
                          onClick={() => copyText(tpl.text, `tpl-${tpl.id}`)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2D4739]/10 text-[11px] font-semibold text-[#2D4739] hover:bg-[#2D4739] hover:text-white transition-colors cursor-pointer shrink-0"
                        >
                          {copiedKey === `tpl-${tpl.id}` ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>
                            {copiedKey === `tpl-${tpl.id}` ? 'Đã chép!' : 'Chép mẫu'}
                          </span>
                        </button>
                      </div>
                      <p className="text-[11px] text-[#58635D] leading-relaxed">{tpl.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <p className="text-sm text-[#58635D] py-8 text-center">
                  Chưa có câu hỏi hay SĐT nhận tin nào.
                </p>
              ) : (
                inquiries.map((inq) => {
                  const replyDraft = replyDrafts[inq.id] ?? inq.adminReply ?? '';
                  return (
                    <div
                      key={inq.id}
                      className="rounded-2xl bg-[#FAF8F4] border border-[#2D4739]/14 p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold ${
                              inq.category === 'cancel'
                                ? 'bg-[#9E2A2B] text-white'
                                : 'bg-[#2D4739] text-white'
                            }`}
                          >
                            <PhoneCall className="w-3 h-3" />
                            <span>
                              {inq.category === 'sdt'
                                ? 'SĐT nhận tin'
                                : inq.category === 'cancel'
                                  ? 'Yêu cầu hủy đơn'
                                  : 'Hỏi đáp Q&A'}
                            </span>
                          </span>
                          <span className="font-bold text-sm text-[#1F2622]">
                            {inq.customerName}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#2D4739]/15 font-mono-tech font-bold text-[#2D4739]">
                            {inq.phone}
                          </span>
                          <span className="text-[#58635D] tabular-nums">{inq.createdAt}</span>
                        </div>

                        <select
                          value={inq.status}
                          onChange={(e) =>
                            onUpdateInquiry(inq.id, {
                              status: e.target.value as InquiryStatus,
                            })
                          }
                          className="px-3 py-1 rounded-full border border-[#C8A97E] bg-[#FFF8EB] text-xs font-semibold text-[#7A5B2B]"
                        >
                          <option value="open">Chờ liên hệ</option>
                          <option value="contacted">Đã liên hệ</option>
                          <option value="resolved">Đã xử lý</option>
                        </select>
                      </div>

                      <p className="text-sm text-[#2D4739] font-medium">
                        {inq.message || inq.topic}
                      </p>

                      {inq.category === 'cancel' && inq.orderId && (
                        <div>
                          <button
                            type="button"
                            onClick={async () => {
                              await onUpdateOrder(inq.orderId, {
                                status: 'Cancelled',
                                cancelReason: inq.message || 'Khách hàng yêu cầu hủy đơn',
                              });
                              await onUpdateInquiry(inq.id, {
                                status: 'resolved',
                                adminReply: `Đã cập nhật hủy đơn ${inq.orderId}`,
                              });
                            }}
                            className="px-3.5 py-1.5 rounded-full bg-[#9E2A2B] text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                          >
                            Xác nhận hủy đơn {inq.orderId} ngay
                          </button>
                        </div>
                      )}

                      <div className="space-y-2 pt-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-semibold text-[#58635D]">
                            Chọn mẫu trả lời nhanh:
                          </span>
                          {REPLY_TEMPLATES.map((tpl) => (
                            <button
                              key={tpl.id}
                              type="button"
                              onClick={() =>
                                setReplyDrafts((prev) => ({ ...prev, [inq.id]: tpl.text }))
                              }
                              className="px-2.5 py-1 rounded-full bg-white border border-[#2D4739]/16 text-[11px] font-semibold text-[#2D4739] hover:bg-[#EAE4D7] transition-colors cursor-pointer"
                            >
                              + {tpl.label}
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={replyDraft}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({ ...prev, [inq.id]: e.target.value }))
                            }
                            placeholder="Chọn mẫu phía trên hoặc nhập nội dung phản hồi khách hàng..."
                            className="flex-1 px-3.5 py-2 rounded-xl border border-[#2D4739]/16 bg-white text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => copyText(replyDraft, `copy-inq-${inq.id}`)}
                            disabled={!replyDraft.trim()}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#2D4739]/20 bg-[#FAF8F4] text-xs font-semibold text-[#2D4739] hover:bg-[#EAE4D7] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
                          >
                            {copiedKey === `copy-inq-${inq.id}` ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {copiedKey === `copy-inq-${inq.id}` ? 'Đã chép!' : 'Chép gửi khách'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await onUpdateInquiry(inq.id, {
                                adminReply: replyDraft,
                                status: 'contacted',
                              });
                              setCopiedKey(`inq-${inq.id}`);
                              setTimeout(() => setCopiedKey(null), 1800);
                            }}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D4739] text-white text-xs font-semibold hover:bg-[#4A6B3E] transition-colors cursor-pointer shrink-0"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>
                              {copiedKey === `inq-${inq.id}` ? 'Đã lưu!' : 'Lưu phản hồi'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}

        {/* TAB 4: Sản phẩm (5) */}
        {tab === 'products' && (
          <section className="bg-white rounded-3xl p-6 sm:p-7 border border-[#2D4739]/14 overflow-x-auto">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D4739] mb-4">
              Danh sách Sản phẩm B2C & Giá gói định kỳ
            </h2>
            <table className="w-full text-left border-collapse min-w-[740px] text-sm">
              <thead>
                <tr className="border-b border-[#2D4739]/18 text-xs text-[#58635D] uppercase">
                  <th className="py-3 pr-4">Sản phẩm</th>
                  <th className="py-3 px-3 text-right">Giá lẻ</th>
                  <th className="py-3 px-3 text-right">1 MO (−10%)</th>
                  <th className="py-3 px-3 text-right">2 MO (−12%)</th>
                  <th className="py-3 px-3 text-right">3 MO (−15%)</th>
                  <th className="py-3 pl-3 text-right">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D4739]/10 tabular-nums">
                {PRODUCTS.map((p) => {
                  const active = stockState[p.id] ?? true;
                  return (
                    <tr key={p.id}>
                      <td className="py-3.5 pr-4 font-semibold text-[#2D4739]">{p.nameVi}</td>
                      <td className="py-3.5 px-3 text-right">{formatVnd(p.retailPrice)}</td>
                      <td className="py-3.5 px-3 text-right">
                        {p.subPrices ? formatVnd(p.subPrices['1m']) : '—'}
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        {p.subPrices ? formatVnd(p.subPrices['2m']) : '—'}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-[#4A6B3E]">
                        {p.subPrices ? formatVnd(p.subPrices['3m']) : '—'}
                      </td>
                      <td className="py-3.5 pl-3 text-right">
                        <button
                          type="button"
                          onClick={() => onToggleStock(p.id)}
                          className={`px-3.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                            active
                              ? 'bg-[#2D4739]/10 text-[#2D4739]'
                              : 'bg-[#EAE4D7] text-[#58635D]'
                          }`}
                        >
                          {active ? 'Còn hàng' : 'Tạm ẩn'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        )}

        {/* TAB 5: Bài Blog (5) */}
        {tab === 'blog' && (
          <section className="bg-white rounded-3xl p-6 sm:p-7 border border-[#2D4739]/14 overflow-x-auto">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D4739] mb-4">
              Danh sách Bài Blog & Tương tác
            </h2>
            <table className="w-full text-left border-collapse min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-[#2D4739]/18 text-xs text-[#58635D] uppercase">
                  <th className="py-3 pr-4">Tiêu đề</th>
                  <th className="py-3 px-3">Tác giả</th>
                  <th className="py-3 px-3">Ngày đăng</th>
                  <th className="py-3 pl-3 text-right">Lượt thích</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D4739]/10">
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td className="py-3.5 pr-4 font-semibold text-[#2D4739]">{post.titleVi}</td>
                    <td className="py-3.5 px-3 text-xs text-[#58635D]">{post.author}</td>
                    <td className="py-3.5 px-3 text-xs tabular-nums text-[#58635D]">
                      {post.date}
                    </td>
                    <td className="py-3.5 pl-3 text-right font-bold text-[#4A6B3E] tabular-nums">
                      {post.likes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* TAB 6: Yêu cầu truy cập */}
        {tab === 'access' && (
          <div className="space-y-6">
            <section className="bg-white rounded-3xl p-6 sm:p-7 border border-[#2D4739]/14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D4739]">
                  Link Public Trang Bán Hàng & Quản Lý
                </h2>
                <p className="text-xs sm:text-sm text-[#58635D]">
                  Khách hàng có thể mở link bán hàng public để mua ngay; còn link public trang quản
                  lý yêu cầu đăng nhập Google và gửi Yêu cầu quyền truy cập để bạn duyệt.
                </p>
                <div className="space-y-1 text-xs font-mono-tech pt-1">
                  <div>
                    <span className="text-[#58635D]">Trang bán hàng public: </span>
                    <strong className="text-[#1F2622]">{originUrl}</strong>
                  </div>
                  <div>
                    <span className="text-[#58635D]">Trang quản lý public: </span>
                    <strong className="text-[#1F2622]">{adminPublicUrl}</strong>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => copyText(originUrl, 'acc-shop')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#2D4739]/22 bg-white text-xs font-semibold text-[#2D4739] hover:bg-[#FAF8F4] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedKey === 'acc-shop' ? 'Đã chép!' : 'Chép link bán hàng'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => copyText(adminPublicUrl, 'acc-admin')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#2D4739] text-white text-xs font-semibold hover:bg-[#4A6B3E] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedKey === 'acc-admin' ? 'Đã chép!' : 'Chép link quản lý'}</span>
                </button>
              </div>
            </section>

            <section className="bg-white rounded-3xl p-6 sm:p-7 border border-[#2D4739]/14 space-y-5">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D4739]">
                  Yêu Cầu Cấp Quyền Truy Cập
                </h2>
                <p className="text-xs sm:text-sm text-[#58635D] mt-1">
                  Duyệt các thành viên đã mở link public và gửi yêu cầu được xem, xử lý đơn hàng.
                </p>
              </div>

              <div className="space-y-3">
                {accessRequests.length === 0 ? (
                  <p className="text-sm text-[#58635D] py-6 text-center">
                    Chưa có thành viên nào gửi yêu cầu truy cập.
                  </p>
                ) : (
                  accessRequests.map((req) => (
                    <div
                      key={req.uid}
                      className="rounded-2xl bg-[#FAF8F4] border border-[#2D4739]/12 p-5 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="font-display text-lg font-bold text-[#2D4739]">
                            {req.displayName}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              req.status === 'approved'
                                ? 'bg-[#2D4739]/12 text-[#2D4739]'
                                : 'bg-[#C8A97E]/25 text-[#7A5B2B]'
                            }`}
                          >
                            {req.status === 'approved' ? 'Đã duyệt' : 'Chờ duyệt'}
                          </span>
                        </div>
                        <div className="text-xs text-[#58635D]">{req.email}</div>
                        <div className="text-xs text-[#3E4842]">
                          Ghi chú: <strong>{req.note || '—'}</strong>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {req.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => onApproveAccess(req)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2D4739] text-white text-xs font-semibold hover:bg-[#4A6B3E] cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Duyệt quyền</span>
                          </button>
                        )}
                        {req.email.toLowerCase() !== OWNER_ADMIN_EMAIL && (
                          <button
                            type="button"
                            onClick={() => onRemoveAdmin(req.email, req.uid)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#9E2A2B]/25 bg-white text-xs font-semibold text-[#9E2A2B] hover:bg-[#FDECEC] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Xóa tài khoản</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}

        {/* TAB 7: Tài khoản quản lý (N) */}
        {tab === 'accounts' && (
          <section className="bg-white rounded-3xl p-6 sm:p-7 border border-[#2D4739]/14 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D4739]">
                  Tài Khoản Đang Có Quyền Quản Lý
                </h2>
                <p className="text-xs sm:text-sm text-[#58635D] mt-1">
                  Danh sách toàn bộ tài khoản đang được phép xem đơn hàng và thông tin khách. Bạn có
                  thể xóa tài khoản quản lý bất kỳ lúc nào.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab('access')}
                className="px-4 py-2 rounded-full border border-[#2D4739]/20 bg-[#FAF8F4] text-xs font-semibold text-[#2D4739] hover:bg-[#EAE4D7] cursor-pointer"
              >
                Xem yêu cầu chờ duyệt ({pendingAccessCount})
              </button>
            </div>

            {/* Quick Add Admin by Gmail */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newAdminEmail.trim().includes('@')) return;
                await onAddAdminEmail(newAdminEmail, newAdminName);
                setNewAdminEmail('');
                setNewAdminName('');
              }}
              className="rounded-2xl bg-[#FAF8F4] border border-[#2D4739]/12 p-4 flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                placeholder="Thêm Gmail thành viên quản trị (VD: ngocanh@gmail.com)"
                className="flex-1 px-3.5 py-2 rounded-xl border border-[#2D4739]/16 bg-white text-xs"
              />
              <input
                type="text"
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                placeholder="Tên hiển thị (VD: Ngọc Anh · CEO)"
                className="sm:w-56 px-3.5 py-2 rounded-xl border border-[#2D4739]/16 bg-white text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D4739] text-white text-xs font-semibold hover:bg-[#4A6B3E] cursor-pointer shrink-0"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Cấp quyền</span>
              </button>
            </form>

            <div className="space-y-3">
              {adminAccounts.map((acc) => {
                const isOwner = acc.email.toLowerCase() === OWNER_ADMIN_EMAIL;
                return (
                  <div
                    key={acc.email}
                    className="rounded-2xl bg-[#FAF8F4] border border-[#2D4739]/12 p-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-semibold text-sm text-[#1F2622]">{acc.email}</div>
                      <div className="text-xs text-[#58635D] mt-0.5">
                        {acc.displayName} · Vai trò: {acc.role}
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-[#2D4739]/10 text-[#2D4739] text-xs font-semibold">
                        Đang hoạt động
                      </span>
                      {!isOwner && (
                        <button
                          type="button"
                          onClick={() => onRemoveAdmin(acc.email, acc.uid)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#9E2A2B]/25 bg-white text-xs font-semibold text-[#9E2A2B] hover:bg-[#FDECEC] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Xóa</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
