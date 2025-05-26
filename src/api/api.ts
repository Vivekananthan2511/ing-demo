import axiosConnection from "./interceptor";

export const api = {
  get: async <T = any>(url: string, params?: object): Promise<T> => {
    const response = await axiosConnection.get<T>(url, { params });
    return response.data;
  },
 
  post: async <T = any>(url: string, data?: object): Promise<T> => {
const response = await axiosConnection.post<T>(url, data);
    return response.data;
  },
 
  put: async <T = any>(url: string, data?: object): Promise<T> => {
    const response = await axiosConnection.put<T>(url, data);
    return response.data;
  },
 
  patch: async <T = any>(url: string, data?: object): Promise<T> => {
    const response = await axiosConnection.patch<T>(url, data);
    return response.data;
  },
 
  delete: async <T = any>(url: string): Promise<T> => {
    const response = await axiosConnection.delete<T>(url);
    return response.data;
  },
};