// ---- CivicSense Frontend API Client ----
// All API calls go through this module.
// Set NEXT_PUBLIC_API_URL in .env.local to point to your Express backend.

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  total?: number;
  page?: number;
  pages?: number;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('civicsense-token');
  }

  setToken(token: string): void {
    localStorage.setItem('civicsense-token', token);
  }

  clearToken(): void {
    localStorage.removeItem('civicsense-token');
  }

  getTokenSync(): string | null {
    return this.getToken();
  }

  setUser(user: { name: string; email?: string }): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('civicsense-user', JSON.stringify(user));
  }

  getUserSync(): { name: string; email?: string } | null {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem('civicsense-user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  clearUser(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('civicsense-user');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const token = this.getToken();

    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Don't set Content-Type for FormData (browser sets it with boundary)
    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `Request failed with status ${response.status}`);
    }

    return data;
  }

  // ---- Auth ----
  async register(body: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) {
    const res = await this.request<{
      token: string;
      user: { id: string; name: string; email: string; phone: string; whatsappEnabled: boolean; notificationPreferences: Record<string, boolean> };
    }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    if (res.success && res.data?.token) {
      this.setToken(res.data.token);
      this.setUser(res.data.user);
    }
    return res;
  }

  async login(body: { email: string; password: string }) {
    const res = await this.request<{
      token: string;
      user: { id: string; name: string; email: string; phone: string; whatsappEnabled: boolean; notificationPreferences: Record<string, boolean> };
    }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    if (res.success && res.data?.token) {
      this.setToken(res.data.token);
      this.setUser(res.data.user);
    }
    return res;
  }

  logout() {
    this.clearToken();
    this.clearUser();
  }

  // ---- Reports ----
  getReports(params?: { page?: number; limit?: number; status?: string; category?: string; wardId?: string; sort?: string }) {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== 'all') searchParams.set(k, String(v));
      });
    }
    const qs = searchParams.toString();
    return this.request<any[]>(`/api/reports${qs ? `?${qs}` : ''}`);
  }

  getNearbyReports(lat: number, lng: number, radius?: number, limit?: number) {
    const params = new URLSearchParams({ lat: String(lat), lng: String(lng) });
    if (radius) params.set('radius', String(radius));
    if (limit) params.set('limit', String(limit));
    return this.request<any[]>(`/api/reports/nearby?${params.toString()}`);
  }

  getReport(id: string) {
    return this.request<any>(`/api/reports/${id}`);
  }

  createReport(body: {
    title: string;
    description: string;
    category?: string;
    lat: number;
    lng: number;
    address?: string;
    photoUrls?: string[];
    photoDataUrl?: string;
  }) {
    return this.request<any>('/api/reports', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  updateReport(id: string, body: { status?: string; note?: string; resolutionNotes?: string }) {
    return this.request<any>(`/api/reports/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  }

  upvoteReport(id: string) {
    return this.request<any>(`/api/reports/${id}/upvote`, { method: 'POST' });
  }

  verifyReport(id: string) {
    return this.request<any>(`/api/reports/${id}/verify`, { method: 'POST' });
  }

  // ---- Upload ----
  uploadPhoto(photoDataUrl: string) {
    return this.request<{ url: string; cloudinaryId: string }>('/api/upload', {
      method: 'POST',
      body: JSON.stringify({ photoDataUrl }),
    });
  }

  // ---- Wards ----
  getWards() {
    return this.request<any[]>('/api/wards');
  }

  getWard(id: string) {
    return this.request<any>(`/api/wards/${id}`);
  }

  // ---- Analytics ----
  getTrends(wardId?: string, days?: number) {
    const params = new URLSearchParams();
    if (wardId) params.set('wardId', wardId);
    if (days) params.set('days', String(days));
    const qs = params.toString();
    return this.request<{ trends: any[]; insights: any[] }>(`/api/analytics/trends${qs ? `?${qs}` : ''}`);
  }

  getHeatmap(wardId?: string) {
    const params = wardId ? `?wardId=${wardId}` : '';
    return this.request<any[]>(`/api/analytics/heatmap${params}`);
  }

  // ---- User ----
  getUser() {
    return this.request<any>('/api/user');
  }

  updateUser(body: { phone?: string; whatsappEnabled?: boolean; notificationPreferences?: Record<string, boolean> }) {
    return this.request<any>('/api/user', {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  }

  // ---- Notifications ----
  sendNotification(body: { userId: string; reportId: string; type: string; channel: string; message: string }) {
    return this.request<any>('/api/notifications', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  getNotifications() {
    return this.request<any[]>('/api/notifications');
  }
}

// Singleton
export const api = new ApiClient(API_URL);

// Also export the class for testing/custom instances
export default api;
