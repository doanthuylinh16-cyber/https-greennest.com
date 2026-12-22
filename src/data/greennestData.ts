export type Language = 'en' | 'vi';

export type PageId =
  | 'home'
  | 'campaign'
  | 'shop'
  | 'business'
  | 'journal'
  | 'about'
  | 'admin';

export type SubscriptionCycle = 'once' | '1m' | '2m' | '3m';

export interface Product {
  id: string;
  nameEn: string;
  nameVi: string;
  subtitleEn: string;
  subtitleVi: string;
  descEn: string;
  descVi: string;
  unitEn: string;
  unitVi: string;
  retailPrice: number;
  subPrices?: {
    '1m': number;
    '2m': number;
    '3m': number;
  };
  variantsEn?: string[];
  variantsVi?: string[];
  isFlagship?: boolean;
  materialNoteEn: string;
  materialNoteVi: string;
  disposalEn: string;
  disposalVi: string;
  inStock: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  variant?: string;
  cycle: SubscriptionCycle;
  unitPrice: number;
  quantity: number;
}

export interface BlogPost {
  id: string;
  titleEn: string;
  titleVi: string;
  categoryEn: string;
  categoryVi: string;
  readTimeEn: string;
  readTimeVi: string;
  date: string;
  author: string;
  excerptEn: string;
  excerptVi: string;
  contentEn: string[];
  contentVi: string[];
  likes: number;
  likedByMe: boolean;
}

export type OrderStatus =
  | 'Confirmed'
  | 'Mockup Sent'
  | 'In Production'
  | 'Delivered'
  | 'Cancelled';

export interface StoreOrder {
  id: string;
  type: 'B2C Retail' | 'B2C Subscription' | 'B2B Hotel Kit' | 'B2B Custom';
  customer: string;
  contact?: string;
  address?: string;
  summary: string;
  totalVnd: number;
  pointsEarned: number;
  status: OrderStatus;
  internalNote?: string;
  cancelReason?: string;
  createdAt: string;
}

export type InquiryCategory = 'sdt' | 'qa' | 'cancel';
export type InquiryStatus = 'open' | 'contacted' | 'resolved';

export interface CustomerInquiry {
  id: string;
  category: InquiryCategory;
  customerName: string;
  phone: string;
  topic: string;
  message: string;
  orderId: string;
  status: InquiryStatus;
  adminReply: string;
  createdAt: string;
}

export interface AccessRequestRecord {
  uid: string;
  email: string;
  displayName: string;
  note: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface AdminAccountRecord {
  id: string;
  uid?: string;
  email: string;
  displayName: string;
  role: 'Owner' | 'Admin';
  status: 'active';
  addedBy?: string;
  createdAt: string;
}

export const OWNER_ADMIN_EMAIL = 'doanthuylinh16@gmail.com';

export const BRAND_COLORS = [
  { name: 'Forest Green', hex: '#2D4739', roleEn: 'Primary Brand & CTAs', roleVi: 'Màu chủ đạo & Nút chính' },
  { name: 'Moss Leaf', hex: '#4A6B3E', roleEn: 'Secondary Eco Accents', roleVi: 'Điểm nhấn sinh thái' },
  { name: 'Bamboo Gold', hex: '#C8A97E', roleEn: 'Natural Bamboo Warmth', roleVi: 'Sắc tre tự nhiên' },
  { name: 'Warm Cream', hex: '#F5F2EB', roleEn: 'Main Canvas Background', roleVi: 'Nền trang ấm áp' },
  { name: 'Pure Surface', hex: '#FFFFFF', roleEn: 'Cards & Content Panels', roleVi: 'Thẻ nội dung & Form' },
  { name: 'Charcoal Ink', hex: '#1F2622', roleEn: 'High-Contrast Copy (AA)', roleVi: 'Chữ chính chuẩn WCAG' },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'smile-box',
    nameEn: 'GreenNest Smile Box',
    nameVi: 'GreenNest Smile Box',
    subtitleEn: '4 Bamboo Toothbrushes · Flagship Bundle',
    subtitleVi: '4 Bàn chải tre · Sản phẩm chủ lực',
    descEn:
      'Four plastic-reducing bamboo toothbrushes in a plastic-free recycled paper box. Choose 4 Adult brushes or 2 Adult + 2 Kids. Subscribe every 3 months for ~21.000đ/brush.',
    descVi:
      'Hộp 4 bàn chải tre giảm nhựa trong hộp giấy tái chế không nhựa (chọn 4 người lớn hoặc 2 người lớn + 2 trẻ em). Gói định kỳ 3 tháng chỉ ~21.000đ/cây.',
    unitEn: 'box',
    unitVi: 'hộp',
    retailPrice: 99000,
    subPrices: {
      '1m': 89100,
      '2m': 87120,
      '3m': 84150,
    },
    variantsEn: ['4 Adult Brushes', '2 Adult + 2 Kids Brushes'],
    variantsVi: ['4 Bàn chải người lớn', '2 Người lớn + 2 Trẻ em'],
    isFlagship: true,
    materialNoteEn: 'Bamboo handle, Nylon bristles, Recycled paper box (plastic-free)',
    materialNoteVi: 'Tay cầm tre, Lông nylon, Hộp giấy tái chế (bao bì không nhựa)',
    disposalEn: 'Pull out nylon bristles with pliers before composting the bamboo handle. Keep dry after use.',
    disposalVi: 'Rút bỏ lông nylon trước khi ủ phân tay cầm tre. Bảo quản nơi khô ráo để tránh mốc.',
    inStock: true,
  },
  {
    id: 'cotton-swabs',
    nameEn: 'Bamboo Cotton Swabs (200 pcs)',
    nameVi: 'Tăm bông tre (200 cái)',
    subtitleEn: '200 Biodegradable Bamboo Swabs',
    subtitleVi: '200 Tăm bông thân tre',
    descEn:
      'Sturdy bamboo stems with soft cotton tips packaged in a recycled paper box—replacing single-use plastic-stick swabs in your daily bathroom routine.',
    descVi:
      'Thân tre chắc chắn kết hợp đầu bông mềm mại, đóng gói trong hộp giấy tái chế thay thế tăm bông cán nhựa dùng một lần.',
    unitEn: 'box',
    unitVi: 'hộp',
    retailPrice: 35000,
    subPrices: {
      '1m': 31500,
      '2m': 30800,
      '3m': 29750,
    },
    materialNoteEn: 'Bamboo sticks, Cotton tips, Recycled paper box',
    materialNoteVi: 'Thân tre, Đầu bông tự nhiên, Hộp giấy tái chế không nhựa',
    disposalEn: 'Compostable bamboo stem & cotton tips. Keep box closed in a dry space.',
    disposalVi: 'Thân tre và đầu bông phân hủy tự nhiên. Đậy kín hộp ở nơi khô thoáng.',
    inStock: true,
  },
  {
    id: 'shampoo-bar',
    nameEn: 'Shampoo Bar',
    nameVi: 'Dầu gội dạng bánh',
    subtitleEn: 'Solid Shampoo Bar · Plastic-Free Box',
    subtitleVi: 'Dầu gội rắn · Bao bì không nhựa',
    descEn:
      'Concentrated solid shampoo bar wrapped in recycled paper—eliminating plastic shampoo bottles while delivering gentle everyday cleansing.',
    descVi:
      'Bánh dầu gội cô đặc bọc giấy tái chế giúp giảm chai nhựa trong phòng tắm mà vẫn làm sạch dịu nhẹ hằng ngày.',
    unitEn: 'bar',
    unitVi: 'bánh',
    retailPrice: 89000,
    subPrices: {
      '1m': 80100,
      '2m': 78320,
      '3m': 75650,
    },
    materialNoteEn: 'Solid botanical shampoo bar, Plastic-free recycled paper wrap',
    materialNoteVi: 'Dầu gội dạng bánh cô đặc, Bao bì giấy tái chế không nhựa',
    disposalEn: 'Place on a draining soap dish between showers so the bar stays dry and lasts longer.',
    disposalVi: 'Đặt trên khay thoát nước khô ráo sau khi gội để bánh dầu gội bền hơn.',
    inStock: true,
  },
  {
    id: 'adult-brush',
    nameEn: 'Adult Bamboo Toothbrush',
    nameVi: 'Bàn chải tre người lớn',
    subtitleEn: 'Single Retail Unit',
    subtitleVi: 'Mua lẻ từng cây',
    descEn:
      'Individual plastic-reducing bamboo toothbrush for adult daily care. Looking for subscription savings? Order via GreenNest Smile Box.',
    descVi:
      'Bàn chải tre giảm nhựa cỡ người lớn mua lẻ. Để mua định kỳ tiết kiệm đến 15% (~21.000đ/cây), chọn gói Smile Box.',
    unitEn: 'unit',
    unitVi: 'cây',
    retailPrice: 29000,
    materialNoteEn: 'Bamboo handle, Nylon bristles, Plastic-free paper box',
    materialNoteVi: 'Tay cầm tre, Lông nylon, Hộp giấy tái chế không nhựa',
    disposalEn: 'Pull out nylon bristles before composting the bamboo handle. Keep dry.',
    disposalVi: 'Rút bỏ lông nylon trước khi ủ phân tay cầm tre. Giữ khô ráo.',
    inStock: true,
  },
  {
    id: 'kids-brush',
    nameEn: 'Kids Bamboo Toothbrush',
    nameVi: 'Bàn chải tre trẻ em',
    subtitleEn: 'Single Retail Unit · Child Size',
    subtitleVi: 'Mua lẻ từng cây · Cỡ trẻ em',
    descEn:
      'Smaller bamboo handle and soft nylon bristles proportioned for children. Available in subscription bundles via the 2 Adult + 2 Kids Smile Box.',
    descVi:
      'Tay cầm tre nhỏ gọn vừa tay bé cùng đầu lông mềm. Có sẵn trong gói định kỳ Smile Box (2 người lớn + 2 trẻ em).',
    unitEn: 'unit',
    unitVi: 'cây',
    retailPrice: 27000,
    materialNoteEn: 'Bamboo handle, Soft nylon bristles, Plastic-free paper box',
    materialNoteVi: 'Tay cầm tre, Lông nylon mềm, Hộp giấy tái chế không nhựa',
    disposalEn: 'Adult supervision advised when removing nylon bristles before composting handle. Keep dry.',
    disposalVi: 'Rút bỏ lông nylon trước khi ủ phân tay cầm tre. Giữ khô ráo.',
    inStock: true,
  },
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: '5-small-steps',
    titleEn: '5 small steps to cut plastic in your bathroom',
    titleVi: '5 bước nhỏ giảm nhựa ngay trong phòng tắm',
    categoryEn: 'Daily Habits',
    categoryVi: 'Thói quen xanh',
    readTimeEn: '3 min read',
    readTimeVi: '3 phút đọc',
    date: '2026-01-05',
    author: 'Lê Ngọc · CMO',
    excerptEn:
      'You do not need an overnight zero-waste makeover. Start with five practical swaps—starting with your toothbrush, swabs, and shampoo bottle.',
    excerptVi:
      'Bạn không cần thay đổi cả cuộc sống ngay lập tức. Hãy bắt đầu từ 5 vật dụng quen thuộc nhất trong phòng tắm.',
    contentEn: [
      'Most household single-use plastic piles up quietly in the bathroom: disposable toothbrushes, plastic-stem cotton swabs, and empty shampoo bottles.',
      'Step 1: Switch to a plastic-reducing bamboo toothbrush. Replacing it every 3 months with the Smile Box keeps four plastic handles out of waste streams per person every year.',
      'Step 2: Swap plastic cotton swabs for bamboo cotton swabs (35.000đ/box of 200). Step 3: Replace liquid shampoo bottles with a solid Shampoo Bar (89.000đ). Step 4: Store bamboo items in a dry cup so they never grow mold. Step 5: Automate replacements every 3 months so convenience never pulls you back to plastic.',
    ],
    contentVi: [
      'Phần lớn rác nhựa sinh hoạt âm thầm tích tụ từ phòng tắm: bàn chải nhựa, tăm bông cán nhựa và vỏ chai dầu gội.',
      'Bước 1: Chuyển sang bàn chải tre giảm nhựa. Thay định kỳ 3 tháng một lần với Smile Box giúp mỗi người giảm 4 cán nhựa mỗi năm.',
      'Bước 2: Đổi sang tăm bông tre (35.000đ/hộp 200 cái). Bước 3: Thử dầu gội dạng bánh (89.000đ) thay chai nhựa. Bước 4: Giữ đồ tre nơi khô ráo để tránh mốc. Bước 5: Dùng gói định kỳ 3 tháng để sống xanh nhẹ nhàng không cần nhớ ngày mua.',
    ],
    likes: 0,
    likedByMe: false,
  },
  {
    id: 'bamboo-vs-plastic',
    titleEn: 'Bamboo vs plastic toothbrush: What is actually different?',
    titleVi: 'Bàn chải tre và bàn chải nhựa: Khác biệt thực sự ở đâu?',
    categoryEn: 'Honest Materials',
    categoryVi: 'Minh bạch vật liệu',
    readTimeEn: '4 min read',
    readTimeVi: '4 phút đọc',
    date: '2026-01-07',
    author: 'Khánh An · COO',
    excerptEn:
      'Why GreenNest calls our brushes “plastic-reducing” rather than “100% plastic-free”—and why honest labeling about nylon bristles matters.',
    excerptVi:
      'Vì sao GreenNest gọi sản phẩm là “giảm nhựa” thay vì “100% không nhựa”—và sự trung thực về phần lông nylon.',
    contentEn: [
      'Many brands market bamboo toothbrushes as “100% plastic-free”, even though their bristles are still made of synthetic nylon. At GreenNest, our Honest core value means telling you the exact material breakdown upfront.',
      'A GreenNest toothbrush replaces the largest piece of plastic—the handle—with biodegradable bamboo, and ships in a plastic-free recycled paper box. However, the bristles are made of soft nylon for effective cleaning and durability.',
      'Why does that still make a meaningful impact? Because removing the petroleum handle and plastic blister pack cuts the vast majority of plastic weight per brush, while the Smile Box 3-month subscription brings cost down to ~21.000đ/brush—close to conventional bamboo-salt plastic brushes.',
    ],
    contentVi: [
      'Nhiều sản phẩm trên thị trường gắn nhãn “100% không nhựa” dù phần lông vẫn là nylon. Với giá trị Honest, GreenNest công khai rõ cấu tạo sản phẩm để khách hàng yên tâm.',
      'Tay cầm GreenNest làm từ tre phân hủy sinh học và hộp giấy tái chế không có nhựa, nhưng đầu lông vẫn là nylon để đảm bảo độ bền và hiệu quả làm sạch.',
      'Việc loại bỏ cán nhựa và vỉ ép nhựa giúp giảm phần lớn lượng nhựa thải ra môi trường mỗi năm, trong khi gói Smile Box 3 tháng giữ chi phí ở mức ~21.000đ/cây, tương đương bàn chải phổ thông.',
    ],
    likes: 0,
    likedByMe: false,
  },
  {
    id: 'how-to-dispose',
    titleEn: 'How to dispose of a bamboo toothbrush properly',
    titleVi: 'Cách xử lý bàn chải tre đúng cách sau 3 tháng sử dụng',
    categoryEn: 'Care & Disposal',
    categoryVi: 'Hướng dẫn thải bỏ',
    readTimeEn: '2 min read',
    readTimeVi: '2 phút đọc',
    date: '2026-01-09',
    author: 'Khánh An · COO',
    excerptEn:
      'A 60-second guide: pull out the nylon bristles with pliers, compost or reuse the bamboo handle, and recycle the paper box.',
    excerptVi:
      'Hướng dẫn nhanh trong 1 phút: rút bỏ lông nylon, ủ phân hoặc tái sử dụng tay cầm tre và tái chế hộp giấy.',
    contentEn: [
      'Dentists recommend replacing your toothbrush every 3 months—which matches our flagship 3-month Smile Box cycle.',
      'Before tossing your old brush: (1) Use a pair of pliers to pull out the nylon bristles and place them in general waste so they do not contaminate compost. (2) Compost the clean bamboo handle in garden soil or repurpose it as a plant marker.',
      'During daily use, always shake off excess water and store your bamboo brush upright in a dry, ventilated cup to prevent moisture mold.',
    ],
    contentVi: [
      'Nha sĩ khuyên thay bàn chải mỗi 3 tháng—trùng khớp với chu kỳ Smile Box 3 tháng của GreenNest.',
      'Khi thay bàn chải cũ: (1) Dùng kìm rút phần lông nylon bỏ vào rác thông thường để không lẫn nhựa vào phân hữu cơ. (2) Đem phần tay cầm tre đi ủ phân hoặc tái sử dụng làm thẻ cắm chậu cây.',
      'Trong quá trình sử dụng hằng ngày, hãy vẩy ráo nước và đặt bàn chải nơi khô thoáng để tránh mốc tự nhiên trên tre.',
    ],
    likes: 0,
    likedByMe: false,
  },
  {
    id: 'how-subscription-works',
    titleEn: 'How the GreenNest subscription & Green Points work',
    titleVi: 'Cách hoạt động của gói định kỳ & Điểm thưởng xanh',
    categoryEn: 'Easy Living',
    categoryVi: 'Tiện lợi & Tiết kiệm',
    readTimeEn: '3 min read',
    readTimeVi: '3 phút đọc',
    date: '2026-01-11',
    author: 'Yến Linh · CTO',
    excerptEn:
      'Save 10% (1 month), 12% (2 months), or 15% (3 months) with free shipping on every subscription delivery—plus 2% cashback in Green Points.',
    excerptVi:
      'Tiết kiệm 10% (1 tháng), 12% (2 tháng) hoặc 15% (3 tháng), miễn phí giao hàng mọi đơn định kỳ và hoàn 2% qua Điểm thưởng xanh.',
    contentEn: [
      'Forgetting to buy a new toothbrush is one of the top reasons people fall back on supermarket plastic brushes. GreenNest subscriptions solve that automatically.',
      'Pick 1-month (-10%, 89.100đ), 2-month (-12%, 87.120đ), or our recommended 3-month Smile Box (-15%, 84.150đ—around 21.000đ per brush). Every subscription order includes FREE shipping regardless of order size.',
      'Plus, every 1.000đ spent (on both retail and subscription orders) earns 1 Green Point worth 20đ off your next order (2% back). For example, an 84.150đ 3-month Smile Box earns 84 points, saving you 1.680đ on your next checkout.',
    ],
    contentVi: [
      'Quên mua bàn chải mới là lý do phổ biến khiến người tiêu dùng quay lại mua bàn chải nhựa ngoài siêu thị. Gói định kỳ GreenNest giúp bạn nhận hàng tự động đúng chu kỳ.',
      'Bạn có thể chọn chu kỳ 1 tháng (-10%: 89.100đ), 2 tháng (-12%: 87.120đ) hoặc 3 tháng (-15%: 84.150đ, chỉ khoảng 21.000đ/cây). Mọi đơn gói định kỳ đều được miễn phí giao hàng.',
      'Ngoài ra, mỗi 1.000đ chi tiêu tích 1 Điểm thưởng xanh (1 điểm = 20đ trừ vào đơn sau, tương đương hoàn 2%). Ví dụ Smile Box gói 3 tháng 84.150đ tích ngay 84 điểm, giảm 1.680đ cho đơn kế tiếp.',
    ],
    likes: 0,
    likedByMe: false,
  },
  {
    id: 'green-tet-gifts',
    titleEn: 'Green corporate gifts for Tết & Hanoi Hotel Kits',
    titleVi: 'Quà tặng doanh nghiệp xanh dịp Tết & Bộ Hotel Kit Hà Nội',
    categoryEn: 'B2B & Hospitality',
    categoryVi: 'Khách sạn & Doanh nghiệp',
    readTimeEn: '4 min read',
    readTimeVi: '4 phút đọc',
    date: '2026-01-13',
    author: 'Ngọc Anh · CEO',
    excerptEn:
      'From Hanoi’s January 1, 2026 ban on single-use plastic toothbrushes in hotels to laser-engraved corporate Tết gifts starting at 100 units.',
    excerptVi:
      'Từ quy định cấm bàn chải nhựa dùng một lần tại khách sạn Hà Nội (1/1/2026) đến giải pháp quà tặng Tết khắc logo từ 100 cây.',
    contentEn: [
      'Starting January 1, 2026, hotels in Hanoi must phase out single-use plastic toothbrushes under Resolution 22/2025/NQ-HĐND. Switching isn’t just compliance—it elevates guest perception when your hotel logo is laser-engraved cleanly on bamboo.',
      'Our tiered B2B pricing starts at just 100 units (26.000đ/unit for 100–299, 21.000đ/unit for 300–999, and 16.000đ/unit for 1.000+), including a free logo mockup and 10–14 day delivery.',
      'Hotels and homestays can also subscribe to the GreenNest Hotel Kit for automatic 3-month deliveries and an extra 5% discount on 12-month contracts.',
    ],
    contentVi: [
      'Từ 1/1/2026, các khách sạn tại Hà Nội bắt đầu lộ trình ngừng sử dụng bàn chải nhựa dùng một lần theo Nghị quyết 22/2025/NQ-HĐND. Đây là cơ hội nâng tầm hình ảnh thương hiệu khi logo khách sạn được khắc laser trực tiếp lên cán tre.',
      'Bảng giá B2B linh hoạt từ MOQ 100 cây (26.000đ/cây cho 100–299 cây, 21.000đ/cây cho 300–999 cây, 16.000đ/cây từ 1.000 cây), tặng mockup miễn phí và giao trong 10–14 ngày.',
      'Khách sạn và homestay có thể ký hợp đồng GreenNest Hotel Kit giao định kỳ 3 tháng/lần và được giảm thêm 5% khi ký hợp đồng 12 tháng.',
    ],
    likes: 0,
    likedByMe: false,
  },
];

export const INITIAL_ORDERS: StoreOrder[] = [
  {
    id: 'GN-260114',
    type: 'B2C Subscription',
    customer: 'Minh Thư',
    contact: '0912345678',
    address: 'Quận Cầu Giấy, Hà Nội',
    summary: 'GreenNest Smile Box (2 Adult + 2 Kids) · 3-Month Plan (−15%)',
    totalVnd: 84150,
    pointsEarned: 84,
    status: 'Confirmed',
    internalNote: '',
    cancelReason: '',
    createdAt: '2026-01-14 09:20',
  },
  {
    id: 'GN-260112',
    type: 'B2B Hotel Kit',
    customer: 'Hanoi Old Quarter Boutique Hotel',
    contact: 'hotel@oldquarter.vn',
    address: 'Quận Hoàn Kiếm, Hà Nội',
    summary: '500 pcs Laser-Engraved · 3-Month Hotel Kit (12-Month Contract −5%)',
    totalVnd: 9975000,
    pointsEarned: 0,
    status: 'In Production',
    internalNote: 'Đã duyệt mockup laser và ký hợp đồng 12 tháng',
    cancelReason: '',
    createdAt: '2026-01-12 15:45',
  },
  {
    id: 'GN-260110',
    type: 'B2C Retail',
    customer: 'Quang Huy',
    contact: '0988776655',
    address: 'Quận 1, TP.HCM',
    summary: 'Smile Box (99.000đ) + Bamboo Cotton Swabs (35.000đ) + Shampoo Bar (89.000đ)',
    totalVnd: 223000,
    pointsEarned: 223,
    status: 'Delivered',
    internalNote: 'Giao thành công qua GHTK',
    cancelReason: '',
    createdAt: '2026-01-10 18:10',
  },
  {
    id: 'GN-260108',
    type: 'B2B Custom',
    customer: 'EcoCraft Tết Gifting Co.',
    contact: 'procurement@ecocraft.vn',
    address: 'Quận Thanh Xuân, Hà Nội',
    summary: '1.200 pcs Custom Logo Laser Engraving (16.000đ/cây)',
    totalVnd: 19200000,
    pointsEarned: 0,
    status: 'Mockup Sent',
    internalNote: 'Đã gửi file mockup qua email khách hàng',
    cancelReason: '',
    createdAt: '2026-01-08 11:05',
  },
];

export const INITIAL_INQUIRIES: CustomerInquiry[] = [
  {
    id: 'INQ-098719',
    category: 'sdt',
    customerName: 'Khách nhận thông tin qua SĐT',
    phone: '0987198803',
    topic: 'Tư vấn Smile Box & Gói định kỳ',
    message: 'Thông tin cần nhận: Tư vấn Smile Box & Gói định kỳ',
    orderId: '',
    status: 'open',
    adminReply: '',
    createdAt: '2026-01-15 06:31',
  },
];

export const INITIAL_ADMIN_ACCOUNTS: AdminAccountRecord[] = [
  {
    id: OWNER_ADMIN_EMAIL,
    email: OWNER_ADMIN_EMAIL,
    displayName: 'Yến Linh (Owner)',
    role: 'Owner',
    status: 'active',
    addedBy: 'system',
    createdAt: '2026-01-05 09:00',
  },
  {
    id: 'hoangkhanhan06@gmail.com',
    email: 'hoangkhanhan06@gmail.com',
    displayName: 'khánh an hoàng',
    role: 'Admin',
    status: 'active',
    addedBy: OWNER_ADMIN_EMAIL,
    createdAt: '2026-01-06 10:15',
  },
  {
    id: 'enche912@gmail.com',
    email: 'enche912@gmail.com',
    displayName: 'Thành viên GreenNest',
    role: 'Admin',
    status: 'active',
    addedBy: OWNER_ADMIN_EMAIL,
    createdAt: '2026-01-06 10:20',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Ngọc Anh',
    role: 'Chief Executive Officer (CEO)',
    focusEn: 'Corporate Strategy, B2B Partnerships & Overall Direction',
    focusVi: 'Chiến lược kinh doanh, Đối tác B2B & Điều hành chung',
    bioEn:
      'Leads GreenNest vision, hotel compliance outreach in Hanoi, and the integration of B2C subscriptions with B2B Hotel Kit contracts.',
    bioVi:
      'Định hướng chiến lược tổng thể, kết nối đối tác khách sạn tại Hà Nội và gắn kết mảng gói định kỳ B2C với hợp đồng Hotel Kit.',
  },
  {
    name: 'Khánh An',
    role: 'Chief Operating Officer (COO)',
    focusEn: 'Business Model, Pricing & Operations Fulfillment',
    focusVi: 'Mô hình kinh doanh, Chốt bảng giá & Vận hành',
    bioEn:
      'Designs the 8-element business model, finalizes B2C/B2B pricing, and oversees domestic bamboo sourcing, plastic-free packaging, and fulfillment.',
    bioVi:
      'Xây dựng 8 yếu tố mô hình kinh doanh, chốt bảng giá B2C/B2B và điều phối nguồn cung xưởng tre, đóng gói không nhựa cùng vận hành giao nhận.',
  },
  {
    name: 'Lê Ngọc',
    role: 'Chief Marketing Officer (CMO)',
    focusEn: 'SWOT, Brand Identity & Small Green Steps Campaign',
    focusVi: 'Phân tích SWOT, Nhận diện thương hiệu & Chiến dịch',
    bioEn:
      'Leads SWOT analysis, stewards the GreenNest visual identity (bird’s nest emblem, 6-color palette, Lexend & Nunito), and directs the 4-week Small Green Steps launch.',
    bioVi:
      'Phụ trách phân tích SWOT, phát triển bộ nhận diện thương hiệu GreenNest (logo tổ chim, 6 màu, Lexend & Nunito) và điều phối chiến dịch Small Green Steps.',
  },
  {
    name: 'Yến Linh',
    role: 'Chief Technology Officer (CTO)',
    focusEn: 'E-Commerce Platform, Subscriptions & Green Points',
    focusVi: 'Nền tảng TMĐT, Gói định kỳ & Hệ thống Điểm thưởng xanh',
    bioEn:
      'Architects the GreenNest storefront, 1/2/3-month automated subscription checkout, Green Points ledger, and live B2B laser mockup tool.',
    bioVi:
      'Xây dựng website TMĐT GreenNest, luồng chọn chu kỳ giao định kỳ 1/2/3 tháng, hệ thống tích điểm xanh và công cụ xem trước khắc laser.',
  },
] as const;

export const CAMPAIGN_WEEKS = [
  {
    week: 1,
    activityEn: '"Swap Your Brush": Launch Smile Box with first-order voucher',
    activityVi: '"Đổi bàn chải": Ra mắt Smile Box, voucher đơn đầu',
    channel: 'TikTok, Shopee Ads',
    budgetVnd: 1500000,
    kpiEn: '10.000 views · 20 subscriptions',
    kpiVi: '10.000 lượt xem · 20 đăng ký',
  },
  {
    week: 2,
    activityEn: '"Swap Your Swabs": Free Bamboo Cotton Swabs box with 3-month Smile Box',
    activityVi: '"Đổi tăm bông": Đăng ký Smile Box gói 3 tháng tặng 1 hộp tăm bông tre',
    channel: 'Facebook, Zalo OA',
    budgetVnd: 1000000,
    kpiEn: '12.000 views · 25 subscriptions',
    kpiVi: '12.000 lượt xem · 25 đăng ký',
  },
  {
    week: 3,
    activityEn: '"Try the Shampoo Bar": Week 3 subscribers receive a Shampoo Bar sample inside Smile Box',
    activityVi: '"Thử dầu gội bánh": Người đăng ký tuần 3 nhận mẫu thử dầu gội bánh trong Smile Box',
    channel: 'KOC (TikTok Shop Affiliate)',
    budgetVnd: 1500000,
    kpiEn: '13.000 views · 25 subscriptions',
    kpiVi: '13.000 lượt xem · 25 đăng ký',
  },
  {
    week: 4,
    activityEn: '"Share Small Steps": Post Smile Box photo with #SmallGreenSteps for bonus Green Points',
    activityVi: '"Chia sẻ bước nhỏ": Khách đăng ảnh Smile Box với #SmallGreenSteps nhận điểm xanh',
    channel: 'TikTok, Instagram, Email',
    budgetVnd: 1000000,
    kpiEn: '15.000 views · 30 subscriptions',
    kpiVi: '15.000 lượt xem · 30 đăng ký',
  },
] as const;

export function getB2BUnitPrice(quantity: number, is12MonthHotelKit: boolean): number {
  let unit = 26000;
  if (quantity >= 1000) unit = 16000;
  else if (quantity >= 300) unit = 21000;

  if (is12MonthHotelKit) {
    return Math.round(unit * 0.95);
  }
  return unit;
}

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}
