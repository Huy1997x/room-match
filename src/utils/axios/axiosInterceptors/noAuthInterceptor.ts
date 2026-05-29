import { AxiosResponse, AxiosError, AxiosInstance } from 'axios';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const API_ENDPOINT_AUTH = '/api/auth/login'; // Example auth endpoint matching your structure

const isAuthAPI = (response: AxiosResponse): boolean => {
  // Function: Check is Auth (getToken) API
  if (response.config.url === apiUrl + API_ENDPOINT_AUTH) {
    return true;
  }
  return false;
};

const noAuthInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // Process successful responses
      if (isAuthAPI(response)) {
        // Handle token caching or storage if necessary
      }
      return response;
    },
    (error: AxiosError) => {
      // Process errors
      return Promise.reject(error);
    }
  );
};

export default noAuthInterceptor;
export { isAuthAPI };
