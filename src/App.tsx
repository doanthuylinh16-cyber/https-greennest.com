import React, { useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { CartDrawer } from './components/CartDrawer';
import { ContactWidget } from './components/ContactWidget';
import { Navbar } from './components/Navbar';
import {
  AccessRequestRecord,
  AdminAccountRecord,
  BlogPost,
  CartItem,
  CustomerInquiry,
  INITIAL_BLOG_POSTS,
  INITIAL_ORDERS,
  InquiryCategory,
  InquiryStatus,
  Language,
  OWNER_ADMIN_EMAIL,
  OrderStatus,
  PRODUCTS,
  PageId,
  Product,
  StoreOrder,
  SubscriptionCycle,
} from './data/greennestData';
import { auth, signInWithGoogle, signOutGoogle } from './lib/firebase';
import {
  addAdminByEmail,
  approveAccessRequest,
  checkUserAdminAccess,
  createPublicInquiry,
  createPublicOrder,
  ensureInitialSeedOnce,
  fetchMyAccessRequest,
  removeAdminAccess,
  submitAccessRequest,
  subscribeAdminData,
  subscribePublicStorefrontState,
  toggleBlogLike,
  updateAdminInquiry,
  updateAdminOrder,
  updateAdminProductStock,
} from './lib/storeService';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BusinessPage } from './pages/BusinessPage';
import { CampaignPage } from './pages/CampaignPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { ShopPage } from './pages/ShopPage';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[#F5F2EB] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white rounded-3xl p-8 border border-[#9E2A2B]/25 space-y-3 text-center">
            <h1 className="font-display text-2xl font-bold text-[#9E2A2B]">
              Đã xảy ra lỗi kết nối dữ liệu
            </h1>
            <p className="text-xs text-[#58635D] break-words">{this.state.error.message}</p>
            <button
              type="button"
              onClick={() => this.setState({ error: null })}
              className="px-5 py-2 rounded-full bg-[#2D4739] text-white text-xs font-semibold cursor-pointer"
            >
              Thử tải lại
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const VALID_PAGES: PageId[] = [
  'home',
  'campaign',
  'shop',
  'business',
  'journal',
  'about',
  'admin',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const param = new URLSearchParams(window.location.search).get('page') as PageId | null;
  if (param && VALID_PAGES.includes(param)) return param;
  const pathSegment = window.location.pathname.replace(/^\/+|\/+$/g, '') as PageId;
  return VALID_PAGES.includes(pathSegment) ? pathSegment : 'home';
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [greenPoints, setGreenPoints] = useState<number>(100);

  // Storefront synced public state
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [likedPostIds, setLikedPostIds] = useState<Record<string, boolean>>({});
  const [stockState, setStockState] = useState<Record<string, boolean>>({
    'smile-box': true,
    'cotton-swabs': true,
    'shampoo-bar': true,
    'adult-brush': true,
    'kids-brush': true,
  });

  // Firebase Auth & Admin Portal state
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [myAccessRequest, setMyAccessRequest] = useState<AccessRequestRecord | null>(null);

  const [orders, setOrders] = useState<StoreOrder[]>(INITIAL_ORDERS);
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([]);
  const [accessRequests, setAccessRequests] = useState<AccessRequestRecord[]>([]);
  const [adminAccounts, setAdminAccounts] = useState<AdminAccountRecord[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Public storefront listeners (stock + blog likes)
  useEffect(() => {
    const unsub = subscribePublicStorefrontState({
      onStockMap: (map) => {
        if (Object.keys(map).length > 0) {
          setStockState((prev) => ({ ...prev, ...map }));
        }
      },
      onBlogLikesMap: (likesMap) => {
        setPosts((prev) =>
          prev.map((post) => ({
            ...post,
            likes: typeof likesMap[post.id] === 'number' ? likesMap[post.id] : post.likes,
          })),
        );
      },
    });
    return unsub;
  }, []);

  // Auth state listener & RBAC gate
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setIsAuthorizedAdmin(false);
        setMyAccessRequest(null);
        setAuthLoading(false);
        return;
      }

      const allowed = await checkUserAdminAccess(currentUser);
      setIsAuthorizedAdmin(allowed);
      if (!allowed) {
        const req = await fetchMyAccessRequest(currentUser.uid);
        setMyAccessRequest(req);
      } else if ((currentUser.email ?? '').toLowerCase() === OWNER_ADMIN_EMAIL) {
        await ensureInitialSeedOnce(currentUser.email ?? OWNER_ADMIN_EMAIL);
      }
      setAuthLoading(false);
    });
    return unsubAuth;
  }, []);

  // Admin real-time listeners (strictly gated on auth + isAuthorizedAdmin)
  useEffect(() => {
    if (authLoading || !user || !isAuthorizedAdmin) return;
    const unsubAdmin = subscribeAdminData({
      onOrders: setOrders,
      onInquiries: setInquiries,
      onAccessRequests: setAccessRequests,
      onAdminAccounts: setAdminAccounts,
    });
    return unsubAdmin;
  }, [authLoading, user, isAuthorizedAdmin]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const url = new URL(window.location.href);
    if (page === 'home') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', page);
    }
    window.history.replaceState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    cycle: SubscriptionCycle,
    variant?: string,
  ) => {
    const unitPrice =
      cycle === 'once' || !product.subPrices
        ? product.retailPrice
        : product.subPrices[cycle];
    const key = `${product.id}__${cycle}__${variant ?? 'default'}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          variant,
          cycle,
          unitPrice,
          quantity: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleQuickAddById = (
    productId: string,
    cycle: SubscriptionCycle,
    variant?: string,
  ) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      handleAddToCart(product, cycle, variant);
    }
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleCheckout = (payload: {
    customerName: string;
    phoneOrEmail: string;
    address: string;
    pointsRedeemed: number;
    pointsEarned: number;
    finalTotal: number;
    hasSubscription: boolean;
  }) => {
    const orderId = `GN-${Math.floor(100000 + Math.random() * 900000)}`;
    const summaryText = cartItems
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        return `${prod?.nameEn ?? item.productId} ×${item.quantity} (${item.cycle})`;
      })
      .join(', ');

    const orderType: StoreOrder['type'] = payload.hasSubscription
      ? 'B2C Subscription'
      : 'B2C Retail';

    void createPublicOrder({
      id: orderId,
      type: orderType,
      customer: payload.customerName,
      contact: payload.phoneOrEmail,
      address: payload.address,
      summary: summaryText,
      totalVnd: payload.finalTotal,
      pointsEarned: payload.pointsEarned,
    });

    setGreenPoints((prev) =>
      Math.max(0, prev - payload.pointsRedeemed + payload.pointsEarned),
    );
    setCartItems([]);
    return orderId;
  };

  const handleSubmitB2BQuote = (payload: {
    company: string;
    contact: string;
    quantity: number;
    isHotelKit: boolean;
    unitPrice: number;
    totalVnd: number;
    brandText: string;
    logoFileName?: string;
  }) => {
    const code = `B2B-${Math.floor(10000 + Math.random() * 90000)}`;
    const orderType: StoreOrder['type'] = payload.isHotelKit
      ? 'B2B Hotel Kit'
      : 'B2B Custom';
    const summary = `${payload.quantity} pcs · Laser: "${payload.brandText}"${
      payload.logoFileName ? ` [${payload.logoFileName}]` : ''
    } · ${payload.unitPrice.toLocaleString('vi-VN')}đ/pc`;

    void createPublicOrder({
      id: code,
      type: orderType,
      customer: payload.company,
      contact: payload.contact,
      address: 'Doanh nghiệp / Khách sạn B2B',
      summary,
      totalVnd: payload.totalVnd,
      pointsEarned: 0,
    });

    return code;
  };

  const handleSubmitInquiry = async (payload: {
    category: InquiryCategory;
    customerName: string;
    phone: string;
    topic: string;
    message: string;
    orderId?: string;
  }) => {
    const id = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    await createPublicInquiry({
      id,
      category: payload.category,
      customerName: payload.customerName,
      phone: payload.phone,
      topic: payload.topic,
      message: payload.message,
      orderId: payload.orderId,
    });
    return id;
  };

  const handleToggleLike = (postId: string) => {
    const currentlyLiked = Boolean(likedPostIds[postId]);
    const delta = currentlyLiked ? -1 : 1;

    setLikedPostIds((prev) => ({ ...prev, [postId]: !currentlyLiked }));
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              likedByMe: !currentlyLiked,
              likes: Math.max(0, post.likes + delta),
            }
          : post,
      ),
    );
    void toggleBlogLike(postId, delta);
  };

  const handleToggleStock = async (productId: string) => {
    const nextVal = !(stockState[productId] ?? true);
    setStockState((prev) => ({ ...prev, [productId]: nextVal }));
    await updateAdminProductStock(productId, nextVal);
  };

  const handleUpdateOrder = async (
    orderId: string,
    updates: { status?: OrderStatus; internalNote?: string; cancelReason?: string },
  ) => {
    await updateAdminOrder(orderId, updates);
  };

  const handleUpdateInquiry = async (
    inquiryId: string,
    updates: { status?: InquiryStatus; adminReply?: string },
  ) => {
    await updateAdminInquiry(inquiryId, updates);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (activePage === 'admin') {
    return (
      <ErrorBoundary>
        <AdminPage
          user={user}
          authLoading={authLoading}
          isAuthorized={isAuthorizedAdmin}
          myAccessRequest={myAccessRequest}
          orders={orders}
          inquiries={inquiries}
          accessRequests={accessRequests}
          adminAccounts={adminAccounts}
          posts={posts.map((p) => ({ ...p, likedByMe: Boolean(likedPostIds[p.id]) }))}
          stockState={stockState}
          onSignInGoogle={async () => {
            await signInWithGoogle();
          }}
          onSignOut={async () => {
            await signOutGoogle();
          }}
          onSubmitAccessRequest={async (note) => {
            if (!user) return;
            await submitAccessRequest(user, note);
            const updated = await fetchMyAccessRequest(user.uid);
            setMyAccessRequest(updated);
          }}
          onToggleStock={handleToggleStock}
          onUpdateOrder={handleUpdateOrder}
          onUpdateInquiry={handleUpdateInquiry}
          onApproveAccess={async (req) => {
            await approveAccessRequest(req, user?.email ?? OWNER_ADMIN_EMAIL);
          }}
          onAddAdminEmail={async (email, displayName) => {
            await addAdminByEmail(email, displayName, user?.email ?? OWNER_ADMIN_EMAIL);
          }}
          onRemoveAdmin={async (email, uid) => {
            await removeAdminAccess(email, uid);
          }}
          onBackToStorefront={() => handleNavigate('home')}
        />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#1F2622]">
        <Navbar
          lang={lang}
          activePage={activePage}
          cartCount={totalCartCount}
          greenPoints={greenPoints}
          onNavigate={handleNavigate}
          onChangeLang={setLang}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <HomePage
              lang={lang}
              onNavigate={handleNavigate}
              onQuickAdd={handleQuickAddById}
            />
          )}
          {activePage === 'campaign' && (
            <CampaignPage lang={lang} onQuickAdd={handleQuickAddById} />
          )}
          {activePage === 'shop' && (
            <ShopPage lang={lang} onAddToCart={handleAddToCart} />
          )}
          {activePage === 'business' && (
            <BusinessPage lang={lang} onSubmitB2BQuote={handleSubmitB2BQuote} />
          )}
          {activePage === 'journal' && (
            <JournalPage
              lang={lang}
              posts={posts.map((p) => ({ ...p, likedByMe: Boolean(likedPostIds[p.id]) }))}
              onToggleLike={handleToggleLike}
            />
          )}
          {activePage === 'about' && <AboutPage lang={lang} />}
        </main>

        <footer className="py-12 border-t border-[#2D4739]/14 bg-[#F5F2EB]">
          <div className="max-w-[1180px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#58635D]">
            <div className="text-center md:text-left">
              <span className="font-display text-lg font-bold text-[#2D4739]">
                GreenNest
              </span>
              <span className="mx-2 text-[#9C7A4C]" aria-hidden="true">·</span>
              <span>Small greener choices, every day</span>
            </div>

            <div className="flex flex-wrap justify-center gap-5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="hover:text-[#2D4739] cursor-pointer"
              >
                {lang === 'en' ? 'Home' : 'Trang chủ'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('campaign')}
                className="hover:text-[#2D4739] cursor-pointer"
              >
                Small Green Steps
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('shop')}
                className="hover:text-[#2D4739] cursor-pointer"
              >
                {lang === 'en' ? 'Shop' : 'Sản phẩm'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('business')}
                className="hover:text-[#2D4739] cursor-pointer"
              >
                {lang === 'en' ? 'For Business' : 'Doanh nghiệp'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('journal')}
                className="hover:text-[#2D4739] cursor-pointer"
              >
                {lang === 'en' ? 'Journal' : 'Blog'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('about')}
                className="hover:text-[#2D4739] cursor-pointer"
              >
                {lang === 'en' ? 'About' : 'Giới thiệu'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('admin')}
                className="hover:text-[#2D4739] cursor-pointer"
              >
                Admin
              </button>
            </div>
          </div>
        </footer>

        <CartDrawer
          open={cartOpen}
          lang={lang}
          items={cartItems}
          greenPoints={greenPoints}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
          onRequestCancel={async (orderId, contact, name) => {
            await handleSubmitInquiry({
              category: 'cancel',
              customerName: name || 'Khách yêu cầu hủy đơn',
              phone: contact || 'Chưa cung cấp',
              topic: `Yêu cầu hủy đơn ${orderId}`,
              message: `Khách hàng yêu cầu hủy đơn ${orderId}`,
              orderId,
            });
          }}
        />

        <ContactWidget
          lang={lang}
          onNavigateToBusiness={() => handleNavigate('business')}
          onSubmitInquiry={handleSubmitInquiry}
        />
      </div>
    </ErrorBoundary>
  );
}
