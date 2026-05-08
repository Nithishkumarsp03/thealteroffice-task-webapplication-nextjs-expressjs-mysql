import { GlobalConstants } from "@/constants/global-constants";
import {
  isExceed,
  isSubceed,
  isValidEmail,
  isValidNumber,
  isValidPassword,
  isValidUserName,
} from "./validations";

export const ValidationMsg = {
  invalidEmail: (email: string) => {
    if (!isValidEmail(email)) {
      return GlobalConstants.ValidationMessages.VALID_EMAIL;
    }
  },
  invalidMobile: (mobile: string) => {
    if (!isValidNumber(mobile)) {
      return GlobalConstants.ValidationMessages.VALID_MOBILE;
    }
  },
  invalidUserName: (userName: string) => {
    if (!isValidUserName(userName)) {
      return GlobalConstants.Messages.INVALID_USERNAME;
    }
  },
  invalidPassword: (password: string) => {
    if (!isValidPassword(password)) {
      return GlobalConstants.Messages.INVALID_PASSWORD;
    }
  },
  maxLength: (value: string, length: number) => {
    if (isExceed(value, length)) {
      return `Must be no more than ${length} characters`;
    }
  },
  minLength: (value: string, length: number) => {
    if (isSubceed(value, length)) {
      return `Must be at least ${length} characters`;
    }
  },
};
