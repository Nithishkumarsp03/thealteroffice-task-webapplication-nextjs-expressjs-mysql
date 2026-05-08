import { ErrorCode } from "@/constants/enums/ErrorEnum";
import { errorMessages } from "@/constants/ErrorMessages";
import { decryptData } from "@/lib/utils/crypto";

const baseURL = "http://localhost:8000/v1/api";

interface BaseRequestOptions {
  headers?: Record<string, string>;
}

interface GetRequestOptions extends BaseRequestOptions {
  method: "GET";
  body?: never;
}

interface PostRequestOptions extends BaseRequestOptions {
  method: "POST" | "PUT";
  body: string | Record<string, any> | File | FormData;
}

interface DeleteRequestOptions extends BaseRequestOptions {
  method: "DELETE";
  body?: never;
}

type RequestOptions = GetRequestOptions | PostRequestOptions | DeleteRequestOptions;

type RequestType = {
  url: string;
  request: RequestOptions;
};

type ErrorJsonData = {
  Code: number;
  Message: string;
};

export const activeControllers = new Set<AbortController>();

export const cancelAllRequests = () => {
  activeControllers.forEach((controller) => controller.abort());
  activeControllers.clear();
};

let activeFetchCount = 0;
export const isFetchInProgress = () => activeFetchCount > 0;

const customFetch = async ({ url, request }: RequestType) => {
  const decryptedToken = localStorage.getItem('authToken');
  const token = decryptedToken ? decryptData(decryptedToken) : "";
  const controller = new AbortController();
  activeControllers.add(controller);

  const requestParams: RequestInit =
    request.body instanceof FormData
      ? {
          method: request.method,
          body: request.body,
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            ...request.headers,
          },
          signal: controller.signal,
        }
      : {
          method: request.method,
          body: request.body ? JSON.stringify(request.body) : undefined,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: token ? `Bearer ${token}` : "",
            ...request.headers,
          },
          signal: controller.signal,
        };

  try {
    activeFetchCount++;
    const response = await fetch(`${baseURL}/${url.replace(/^\//, '')}`, requestParams);
    const contentType = response.headers.get("content-type");

    if (!response.ok) {
      const statusCode = response.status as ErrorCode;
      let errorMessage = errorMessages[statusCode] || "An unexpected error occurred.";

      if (contentType?.includes("application/json")) {
        try {
          const errorData: ErrorJsonData = await response.json();
          
          if ( response.status === 401) {
            localStorage.removeItem('authToken');
            window.location.href = '/login';
            return;
          }

          if (errorData?.Code) {
            errorMessage = errorMessages[errorData.Code as ErrorCode] || errorData.Message || errorMessage;
          }
        } catch {
          
        }
      }

      return Promise.reject(new Error(errorMessage));
    }

    if (contentType?.includes("application/json")) {
      return await response.json();
    } else {
      const blob = await response.blob();
      if (blob?.size) return blob;
      return true;
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return Promise.reject(new Error("Request cancelled"));
    }
    
    if (error instanceof Error) {
      return Promise.reject(error);
    }
    
    return Promise.reject(new Error("An unexpected error occurred"));
  } finally {
    activeFetchCount--;
    activeControllers.delete(controller);
  }
};

export default customFetch;