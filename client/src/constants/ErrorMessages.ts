import { ErrorCode } from "./enums/ErrorEnum";

export const errorMessages: Record<ErrorCode, string> = {
  [ErrorCode.BadRequest]: "The server cannot process the request due to a client error.",
  [ErrorCode.Unauthorized]: "You need to log in to access this resource.",
  [ErrorCode.Forbidden]: "You don’t have permission to view this content.",
  [ErrorCode.NotFound]: "We couldn’t find what you’re looking for.",
  [ErrorCode.MethodNotAllowed]: "This action isn’t allowed. Please try a different request.",
  [ErrorCode.RequestTimeout]: "The request took too long. Please try again.",
  [ErrorCode.Conflict]: "There’s a conflict with your request. Please review and try again.",
  [ErrorCode.TooManyRequests]: "You’ve made too many requests. Please wait a moment before trying again.",
  [ErrorCode.InternalServerError]: "Something went wrong on our end. Please try again later.",
  [ErrorCode.NotImplemented]: "This feature isn’t available yet.",
  [ErrorCode.BadGateway]: "The server received an invalid response. Please try again later.",
  [ErrorCode.ServiceUnavailable]: "The service is temporarily unavailable. Please try again soon.",
  [ErrorCode.GatewayTimeout]: "The server took too long to respond. Please try again later.",
  [ErrorCode.HttpVersionNotSupported]: "Your request used an unsupported HTTP version.",
};
