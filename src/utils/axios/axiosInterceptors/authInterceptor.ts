import { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

const authRequestInterceptor = (config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('accessToken');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

const authResponseInterceptor = (response: AxiosResponse) => {
  return response;
};

const authResponseErrorInterceptor = async (error: AxiosError) => {
  if (error.response && error.response.status === 401) {
    // Handle unauthorized errors (e.g. logging out or token refresh)
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    window.location.href = '/login';
  }
  return Promise.reject(error);
};

export const setupAuthInterceptors = (instance: AxiosInstance) => {
  instance.interceptors.request.use(authRequestInterceptor, (error) => Promise.reject(error));
  instance.interceptors.response.use(authResponseInterceptor, authResponseErrorInterceptor);
};
