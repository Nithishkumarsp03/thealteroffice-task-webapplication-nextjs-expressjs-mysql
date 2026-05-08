export type ButtonVariant = "primary" | "secondary" | "warning" | "danger" | "";

export type checkTypeFormat = "email" | "password" | "text" | "number" | "username";

export type ToastStatus = "success" | "error" | "info" | "warning";

export type Position = "start" | "middle" | "end" | "";

export interface InitialSortingStateType {
  sortColumn: string;
  sortOrder: "Asc" | "Desc" | "";
}
export interface RequestAdapterInterface {
  get: <T>(url: string) => Promise<T>;
  post: <T>(url: string, data: string | Record<string, any> | File | FormData) => Promise<T>;
  put: <T>(url: string, data: string | Record<string, any> | File | FormData) => Promise<T>;
  delete: <T>(url: string) => Promise<T>;
}