// Mục đích: Cấu hình và quản lý việc gọi API (fetch data) chung cho toàn bộ App.

// Thay BASE_URL thành domain API thực tế của bạn
export const BASE_URL = "https://thuong-gia-thi-truong.dev.web360.vn/api";

interface FetchOptions extends RequestInit {
  params?: Record<string, string>;
}

/**
 * Hàm gọi API chung
 */
const request = async <T>(
  endpoint: string,
  options: RequestInit & { params?: Record<string, string> },
): Promise<T> => {
  let url = `${BASE_URL}${endpoint}`;

  // Xử lý query params nếu có
  if (options.params) {
    const searchParams = new URLSearchParams(options.params);
    url += `?${searchParams.toString()}`;
  }

  // Khởi tạo headers và gắn Access Token nếu cần
  const headers = new Headers(options.headers);
  const token = localStorage.getItem("access_token"); // Cách lấy token tùy thuộc vào app (e.g. từ state, Zalo SDK)
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // Gọi API
  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Xử lý lỗi chung (VD: Nếu server trả về 401 Unauthorized, 500 Internal Error,...)
  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`[API ERROR] ${response.status} - ${url}:`, errorBody);
    throw new Error(`API request failed with status ${response.status}`);
  }

  // Trả về JSON
  return response.json() as Promise<T>;
};

/**
 * Các hàm helper để gọi method GET, POST, PUT, DELETE nhanh gọn
 */
export const api = {
  get: <T>(endpoint: string, options?: FetchOptions) => {
    return request<T>(endpoint, { ...options, method: "GET" });
  },
  post: <T>(endpoint: string, body: any, options?: FetchOptions) => {
    return request<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(body),
      headers: { ...options?.headers, "Content-Type": "application/json" },
    });
  },
  put: <T>(endpoint: string, body: any, options?: FetchOptions) => {
    return request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(body),
      headers: { ...options?.headers, "Content-Type": "application/json" },
    });
  },
  delete: <T>(endpoint: string, options?: FetchOptions) => {
    return request<T>(endpoint, { ...options, method: "DELETE" });
  },
};
