export enum ApiStatus {
  OK = "ok",
  ERROR = "error",
  FROM_ERRORS = "from_errors",
  REDIRECT = "redirect",
}

export type ApiSuccess<T extends Record<string, unknown> | unknown = unknown> = T & {
  status: ApiStatus.OK;
};
export type ApiError<T extends Record<string, unknown> = { error: string }> = T & {
  status: ApiStatus.ERROR;
};

export type ApiFromErrors<
  T extends Record<string, unknown> = { errors: Record<string, string> }
> = T & {
  status: ApiStatus.FROM_ERRORS;
};

export type ApiRedirect<T extends Record<string, unknown> = { url: string }> = T & {
  status: ApiStatus.REDIRECT;
};

export type ApiResponse<
  T extends Record<string, unknown> | unknown = unknown,
  K extends Record<string, unknown> = { error: string },
  R extends Record<string, unknown> = { errors: Record<string, string> },
  S extends Record<string, unknown> = { url: string }
> = ApiSuccess<T> | ApiError<K> | ApiFromErrors<R> | ApiRedirect<S>;