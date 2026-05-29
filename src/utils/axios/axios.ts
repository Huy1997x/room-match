import apiWithAuth from './axiosInstances/apiWithAuth';
import apiWithoutAuth from './axiosInstances/apiWithoutAuth';
import { setupAuthInterceptors } from './axiosInterceptors/authInterceptor';
import noAuthInterceptor from './axiosInterceptors/noAuthInterceptor';

// Initialize Interceptors
setupAuthInterceptors(apiWithAuth);
noAuthInterceptor(apiWithoutAuth);

export { apiWithAuth, apiWithoutAuth };
