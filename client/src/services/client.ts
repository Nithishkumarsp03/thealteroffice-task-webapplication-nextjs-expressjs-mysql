import customFetch from "../services/customFetch";
import { RequestAdapterInterface } from "../types/common";

export const requestAdapter: RequestAdapterInterface = {
  get: async <T>(url: string): Promise<T> => {
    const response = await customFetch({ 
      url, 
      request: { method: "GET" } 
    });
    return response;
  },

  post: async <T>(
    url: string,
    data: string | Record<string, any> | File | FormData
  ): Promise<T> => {
    const response = await customFetch({
      url,
      request: { method: "POST", body: data },
    });
    return response;
  },

  put: async <T>(
    url: string,
    data: string | Record<string, any> | File | FormData
  ): Promise<T> => {
    const response = await customFetch({
      url,
      request: { method: "PUT", body: data },
    });
    return response;
  },

  delete: async <T>(url: string): Promise<T> => {
    const response = await customFetch({ 
      url, 
      request: { method: "DELETE" } 
    });
    return response;
  },
};

// Usage Example:
// // GET request
// const products = await requestAdapter.get<Product[]>('products');
//
// // POST request
// const newProduct = await requestAdapter.post<Product>('products', { name: 'New Product', price: 29.99 });
//
// // PUT request
// const updatedProduct = await requestAdapter.put<Product>('products/1', { name: 'Updated Product' });
//
// // DELETE request
// await requestAdapter.delete('products/1');