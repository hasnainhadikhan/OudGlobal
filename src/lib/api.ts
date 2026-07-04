// ─── Base API configuration ─────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function getToken(): string | null {
  return localStorage.getItem('token');
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'API request failed');
  }
  return data as T;
}

// ─── Auth ───────────────────────────────────────────────────────
export const authApi = {
  register: (body: { name: string; email: string; password: string; phone?: string }) =>
    request<{ success: boolean; token: string; user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  login: (body: { email: string; password: string }) =>
    request<{ success: boolean; token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  getMe: () => request<{ success: boolean; user: User }>('/auth/me'),

  updatePassword: (body: { currentPassword: string; newPassword: string }) =>
    request<{ success: boolean; message: string }>('/auth/update-password', {
      method: 'PUT',
      body: JSON.stringify(body),
    }),
};

// ─── Products ───────────────────────────────────────────────────
export const productApi = {
  getAll: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : '';
    return request<ProductsResponse>(`/products${qs}`);
  },

  getBySlug: (slug: string) =>
    request<{ success: boolean; product: ApiProduct }>(`/products/${slug}`),

  create: (body: Partial<ApiProduct>) =>
    request<{ success: boolean; product: ApiProduct }>('/products', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  update: (id: string, body: Partial<ApiProduct>) =>
    request<{ success: boolean; product: ApiProduct }>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  delete: (id: string) =>
    request<{ success: boolean; message: string }>(`/products/${id}`, { method: 'DELETE' }),

  addReview: (id: string, body: { rating: number; comment: string }) =>
    request<{ success: boolean; message: string }>(`/products/${id}/reviews`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
};

// ─── Orders ─────────────────────────────────────────────────────
export const orderApi = {
  create: (body: CreateOrderBody) =>
    request<{ success: boolean; order: ApiOrder }>('/orders', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  getMyOrders: () =>
    request<{ success: boolean; orders: ApiOrder[] }>('/orders/my'),

  getById: (id: string) =>
    request<{ success: boolean; order: ApiOrder }>(`/orders/${id}`),

  cancel: (id: string) =>
    request<{ success: boolean; message: string }>(`/orders/${id}/cancel`, { method: 'PUT' }),
};

// ─── Cart ───────────────────────────────────────────────────────
export const cartApi = {
  get: () => request<{ success: boolean; cart: ApiCartItem[] }>('/cart'),

  add: (body: { product: string; size?: string; qty?: number }) =>
    request<{ success: boolean; cart: ApiCartItem[] }>('/cart', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  update: (body: { product: string; size?: string; qty: number }) =>
    request<{ success: boolean; cart: ApiCartItem[] }>('/cart', {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  remove: (body: { product: string; size?: string }) =>
    request<{ success: boolean; cart: ApiCartItem[] }>('/cart/item', {
      method: 'DELETE',
      body: JSON.stringify(body),
    }),

  clear: () =>
    request<{ success: boolean; cart: ApiCartItem[] }>('/cart', { method: 'DELETE' }),
};

// ─── Users ──────────────────────────────────────────────────────
export const userApi = {
  getProfile: () =>
    request<{ success: boolean; user: User }>('/users/profile'),

  updateProfile: (body: { name?: string; phone?: string; address?: Address }) =>
    request<{ success: boolean; user: User }>('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  toggleWishlist: (productId: string) =>
    request<{ success: boolean; action: string; wishlist: string[] }>(
      `/users/wishlist/${productId}`,
      { method: 'POST' }
    ),
};

// ─── Types ──────────────────────────────────────────────────────
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  phone?: string;
  address?: Address;
  wishlist?: ApiProduct[];
}

export interface Address {
  street?: string;
  city?: string;
  country?: string;
}

export interface ApiProduct {
  _id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  price: number;
  type: string;
  category: string;
  gender: string;
  badge?: string | null;
  image: string;
  images?: string[];
  sizes?: string[];
  notes?: { top?: string[]; heart?: string[]; base?: string[] };
  stock: number;
  isSpecialEdition?: boolean;
  isTester?: boolean;
  rating: number;
  numReviews: number;
}

export interface ApiCartItem {
  product: ApiProduct;
  size?: string;
  qty: number;
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  total: number;
  pages: number;
  currentPage: number;
  products: ApiProduct[];
}

export interface ApiOrder {
  _id: string;
  user: User | string;
  orderItems: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  orderStatus: string;
  isPaid: boolean;
  isDelivered: boolean;
  trackingNumber?: string;
  createdAt: string;
}

export interface OrderItem {
  product: string;
  name: string;
  image: string;
  price: number;
  size?: string;
  qty: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  province?: string;
  country: string;
  postalCode?: string;
}

export interface CreateOrderBody {
  orderItems: { product: string; qty: number; size?: string }[];
  shippingAddress: ShippingAddress;
  paymentMethod?: string;
  notes?: string;
}
