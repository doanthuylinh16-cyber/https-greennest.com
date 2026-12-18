import { User } from 'firebase/auth';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  AccessRequestRecord,
  AdminAccountRecord,
  CustomerInquiry,
  INITIAL_ADMIN_ACCOUNTS,
  INITIAL_BLOG_POSTS,
  INITIAL_INQUIRIES,
  INITIAL_ORDERS,
  InquiryStatus,
  OWNER_ADMIN_EMAIL,
  OrderStatus,
  PRODUCTS,
  StoreOrder,
} from '../data/greennestData';
import { OperationType, db, handleFirestoreError } from './firebase';

function formatTimestamp(ts: unknown): string {
  if (ts instanceof Timestamp) {
    const d = ts.toDate();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
  }
  if (typeof ts === 'string') return ts;
  return new Date().toISOString().slice(0, 16).replace('T', ' ');
}

export function subscribePublicStorefrontState(callbacks: {
  onStockMap: (map: Record<string, boolean>) => void;
  onBlogLikesMap: (map: Record<string, number>) => void;
}) {
  const unsubProducts = onSnapshot(
    query(collection(db, 'products'), limit(20)),
    (snap) => {
      const next: Record<string, boolean> = {};
      snap.forEach((d) => {
        const data = d.data();
        if (typeof data.inStock === 'boolean') {
          next[d.id] = data.inStock;
        }
      });
      callbacks.onStockMap(next);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'products');
    },
  );

  const unsubBlog = onSnapshot(
    query(collection(db, 'blogPosts'), limit(20)),
    (snap) => {
      const next: Record<string, number> = {};
      snap.forEach((d) => {
        const data = d.data();
        if (typeof data.likes === 'number') {
          next[d.id] = data.likes;
        }
      });
      callbacks.onBlogLikesMap(next);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'blogPosts');
    },
  );

  return () => {
    unsubProducts();
    unsubBlog();
  };
}

export async function createPublicOrder(order: {
  id: string;
  type: StoreOrder['type'];
  customer: string;
  contact: string;
  address: string;
  summary: string;
  totalVnd: number;
  pointsEarned: number;
}) {
  const path = `orders/${order.id}`;
  try {
    await setDoc(doc(db, 'orders', order.id), {
      id: order.id.slice(0, 40),
      type: order.type,
      customer: order.customer.slice(0, 160),
      contact: order.contact.slice(0, 160),
      address: order.address.slice(0, 250),
      summary: order.summary.slice(0, 500),
      totalVnd: Math.max(0, Math.min(500000000, Math.round(order.totalVnd))),
      pointsEarned: Math.max(0, Math.min(500000, Math.round(order.pointsEarned))),
      status: 'Confirmed',
      internalNote: '',
      cancelReason: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function createPublicInquiry(inquiry: {
  id: string;
  category: CustomerInquiry['category'];
  customerName: string;
  phone: string;
  topic: string;
  message: string;
  orderId?: string;
}) {
  const path = `inquiries/${inquiry.id}`;
  try {
    await setDoc(doc(db, 'inquiries', inquiry.id), {
      id: inquiry.id.slice(0, 64),
      category: inquiry.category,
      customerName: inquiry.customerName.trim().slice(0, 120) || 'Khách hàng GreenNest',
      phone: inquiry.phone.trim().slice(0, 60),
      topic: inquiry.topic.trim().slice(0, 180) || 'Tư vấn sản phẩm',
      message: inquiry.message.trim().slice(0, 600),
      orderId: (inquiry.orderId ?? '').trim().slice(0, 40),
      status: 'open',
      adminReply: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function toggleBlogLike(postId: string, incrementBy: 1 | -1) {
  const path = `blogPosts/${postId}`;
  const ref = doc(db, 'blogPosts', postId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      if (incrementBy === 1) {
        await setDoc(ref, {
          id: postId,
          likes: 1,
          updatedAt: serverTimestamp(),
        });
      }
      return;
    }
    const currentLikes = typeof snap.data().likes === 'number' ? snap.data().likes : 0;
    const nextLikes = Math.max(0, currentLikes + incrementBy);
    await updateDoc(ref, {
      likes: nextLikes,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function checkUserAdminAccess(user: User): Promise<boolean> {
  const email = (user.email ?? '').toLowerCase();
  if (!user.emailVerified || !email) return false;
  if (email === OWNER_ADMIN_EMAIL) return true;

  try {
    const uidSnap = await getDoc(doc(db, 'admins', user.uid));
    if (uidSnap.exists()) return true;

    const emailSnap = await getDoc(doc(db, 'adminEmails', email));
    return emailSnap.exists();
  } catch {
    return false;
  }
}

export async function fetchMyAccessRequest(uid: string): Promise<AccessRequestRecord | null> {
  const path = `accessRequests/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'accessRequests', uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      uid: d.uid,
      email: d.email,
      displayName: d.displayName,
      note: d.note ?? '',
      status: d.status ?? 'pending',
      createdAt: formatTimestamp(d.createdAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function submitAccessRequest(user: User, note: string) {
  const path = `accessRequests/${user.uid}`;
  try {
    const ref = doc(db, 'accessRequests', user.uid);
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        displayName: (user.displayName || user.email || 'Thành viên').slice(0, 120),
        note: note.trim().slice(0, 300),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid: user.uid,
        email: (user.email ?? '').toLowerCase().slice(0, 160),
        displayName: (user.displayName || user.email || 'Thành viên').slice(0, 120),
        note: note.trim().slice(0, 300),
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeAdminData(callbacks: {
  onOrders: (orders: StoreOrder[]) => void;
  onInquiries: (inquiries: CustomerInquiry[]) => void;
  onAccessRequests: (reqs: AccessRequestRecord[]) => void;
  onAdminAccounts: (accounts: AdminAccountRecord[]) => void;
}) {
  const unsubOrders = onSnapshot(
    query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(100)),
    (snap) => {
      const list: StoreOrder[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: data.id ?? d.id,
          type: data.type ?? 'B2C Retail',
          customer: data.customer ?? '',
          contact: data.contact ?? '',
          address: data.address ?? '',
          summary: data.summary ?? '',
          totalVnd: typeof data.totalVnd === 'number' ? data.totalVnd : 0,
          pointsEarned: typeof data.pointsEarned === 'number' ? data.pointsEarned : 0,
          status: data.status ?? 'Confirmed',
          internalNote: data.internalNote ?? '',
          cancelReason: data.cancelReason ?? '',
          createdAt: formatTimestamp(data.createdAt),
        };
      });
      callbacks.onOrders(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'orders'),
  );

  const unsubInquiries = onSnapshot(
    query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(100)),
    (snap) => {
      const list: CustomerInquiry[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: data.id ?? d.id,
          category: data.category ?? 'sdt',
          customerName: data.customerName ?? 'Khách hàng',
          phone: data.phone ?? '',
          topic: data.topic ?? '',
          message: data.message ?? '',
          orderId: data.orderId ?? '',
          status: data.status ?? 'open',
          adminReply: data.adminReply ?? '',
          createdAt: formatTimestamp(data.createdAt),
        };
      });
      callbacks.onInquiries(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'inquiries'),
  );

  const unsubRequests = onSnapshot(
    query(collection(db, 'accessRequests'), orderBy('createdAt', 'desc'), limit(50)),
    (snap) => {
      const list: AccessRequestRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          uid: data.uid ?? d.id,
          email: data.email ?? '',
          displayName: data.displayName ?? '',
          note: data.note ?? '',
          status: data.status ?? 'pending',
          createdAt: formatTimestamp(data.createdAt),
        };
      });
      callbacks.onAccessRequests(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'accessRequests'),
  );

  const unsubAdmins = onSnapshot(
    query(collection(db, 'adminEmails'), orderBy('createdAt', 'asc'), limit(50)),
    (snap) => {
      const list: AdminAccountRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          email: data.email ?? d.id,
          displayName: data.displayName ?? d.id,
          role: data.role ?? 'Admin',
          status: 'active',
          addedBy: data.addedBy,
          createdAt: formatTimestamp(data.createdAt),
        };
      });
      callbacks.onAdminAccounts(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'adminEmails'),
  );

  return () => {
    unsubOrders();
    unsubInquiries();
    unsubRequests();
    unsubAdmins();
  };
}

export async function ensureInitialSeedOnce(currentUserEmail: string) {
  const sentinelRef = doc(db, 'system', 'seed');
  try {
    const sentinel = await getDoc(sentinelRef);
    if (sentinel.exists()) return false;

    const batch = writeBatch(db);
    for (const acc of INITIAL_ADMIN_ACCOUNTS) {
      batch.set(doc(db, 'adminEmails', acc.email), {
        email: acc.email,
        displayName: acc.displayName,
        role: acc.role,
        status: 'active',
        addedBy: acc.addedBy ?? currentUserEmail,
        createdAt: serverTimestamp(),
      });
    }
    for (const prod of PRODUCTS) {
      batch.set(doc(db, 'products', prod.id), {
        id: prod.id,
        inStock: prod.inStock,
        updatedAt: serverTimestamp(),
      });
    }
    for (const post of INITIAL_BLOG_POSTS) {
      batch.set(doc(db, 'blogPosts', post.id), {
        id: post.id,
        likes: post.likes,
        updatedAt: serverTimestamp(),
      });
    }
    for (const order of INITIAL_ORDERS) {
      batch.set(doc(db, 'orders', order.id), {
        id: order.id,
        type: order.type,
        customer: order.customer,
        contact: order.contact ?? '',
        address: order.address ?? '',
        summary: order.summary,
        totalVnd: order.totalVnd,
        pointsEarned: order.pointsEarned,
        status: order.status,
        internalNote: order.internalNote ?? '',
        cancelReason: order.cancelReason ?? '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const inq of INITIAL_INQUIRIES) {
      batch.set(doc(db, 'inquiries', inq.id), {
        id: inq.id,
        category: inq.category,
        customerName: inq.customerName,
        phone: inq.phone,
        topic: inq.topic,
        message: inq.message,
        orderId: inq.orderId,
        status: inq.status,
        adminReply: inq.adminReply,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    batch.set(sentinelRef, { seededAt: serverTimestamp() });
    await batch.commit();
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'system/seed');
  }
}

export async function updateAdminOrder(
  orderId: string,
  updates: { status?: OrderStatus; internalNote?: string; cancelReason?: string },
) {
  const path = `orders/${orderId}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.internalNote !== undefined)
      payload.internalNote = updates.internalNote.slice(0, 400);
    if (updates.cancelReason !== undefined)
      payload.cancelReason = updates.cancelReason.slice(0, 300);
    await updateDoc(doc(db, 'orders', orderId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateAdminInquiry(
  inquiryId: string,
  updates: { status?: InquiryStatus; adminReply?: string },
) {
  const path = `inquiries/${inquiryId}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.adminReply !== undefined)
      payload.adminReply = updates.adminReply.slice(0, 400);
    await updateDoc(doc(db, 'inquiries', inquiryId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateAdminProductStock(productId: string, inStock: boolean) {
  const path = `products/${productId}`;
  try {
    const ref = doc(db, 'products', productId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, { inStock, updatedAt: serverTimestamp() });
    } else {
      await setDoc(ref, { id: productId, inStock, updatedAt: serverTimestamp() });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function approveAccessRequest(
  req: AccessRequestRecord,
  approvedByEmail: string,
) {
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'accessRequests', req.uid), {
      status: 'approved',
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'admins', req.uid), {
      uid: req.uid,
      email: req.email.toLowerCase(),
      displayName: req.displayName,
      role: 'Admin',
      status: 'active',
      addedBy: approvedByEmail,
      createdAt: serverTimestamp(),
    });
    batch.set(doc(db, 'adminEmails', req.email.toLowerCase()), {
      email: req.email.toLowerCase(),
      displayName: req.displayName,
      role: 'Admin',
      status: 'active',
      addedBy: approvedByEmail,
      createdAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `accessRequests/${req.uid}`);
  }
}

export async function addAdminByEmail(
  emailRaw: string,
  displayName: string,
  addedByEmail: string,
) {
  const email = emailRaw.trim().toLowerCase();
  const path = `adminEmails/${email}`;
  try {
    await setDoc(doc(db, 'adminEmails', email), {
      email,
      displayName: (displayName.trim() || email).slice(0, 120),
      role: 'Admin',
      status: 'active',
      addedBy: addedByEmail,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminAccess(emailRaw: string, uid?: string) {
  const email = emailRaw.toLowerCase();
  if (email === OWNER_ADMIN_EMAIL) return;
  try {
    await deleteDoc(doc(db, 'adminEmails', email));
    if (uid) {
      await deleteDoc(doc(db, 'admins', uid));
      await deleteDoc(doc(db, 'accessRequests', uid));
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `adminEmails/${email}`);
  }
}
