import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import { message } from 'antd';
import { storage } from '@/utils/storage';

export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
}

const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = storage.get<string>('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

request.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const payload = response.data;

    // Compatible with both wrapped `{ code, data }` and raw payloads
    if (payload && typeof payload === 'object' && 'code' in payload) {
      if (payload.code === 0 || payload.code === 200) {
        return payload.data as never;
      }
      const errMsg = payload.message || 'Request failed';
      void message.error(errMsg);
      return Promise.reject(new Error(errMsg));
    }

    return payload;
  },
  (error: AxiosError<ApiResponse>) => {
    const status = error.response?.status;
    const msg = error.response?.data?.message ?? error.message ?? 'Network error';

    if (status === 401) {
      void message.error('Unauthorized, please sign in again');
    } else if (status === 403) {
      void message.error('Forbidden');
    } else if (status === 404) {
      void message.error('Resource not found');
    } else if (status && status >= 500) {
      void message.error('Server error');
    } else {
      void message.error(msg);
    }

    return Promise.reject(error);
  },
);

export function get<T = unknown>(url: string, config?: AxiosRequestConfig) {
  return request.get<unknown, T>(url, config);
}

export function post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) {
  return request.post<unknown, T>(url, data, config);
}

export function put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) {
  return request.put<unknown, T>(url, data, config);
}

export function del<T = unknown>(url: string, config?: AxiosRequestConfig) {
  return request.delete<unknown, T>(url, config);
}

export default request;
