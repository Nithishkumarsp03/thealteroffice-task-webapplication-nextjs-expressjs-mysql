import { checkTypeFormat } from "@/types/common";
import {
  isExceed,
  isSubceed,
  isValidNumber,
  isValidText,
  isValidUserName,
} from "./validations";
import { ValidationMsg } from "./ValidationMessages";

// use in onChangehandler to validate form elements
export const isValidFormElement = (
  name: string,
  value: any,
  checkType?: checkTypeFormat,
  maxLength?: number,
  minLength?: number
): boolean => {
  if (maxLength && isExceed(value, maxLength)) {
    return false;
  }
  if (minLength && isSubceed(value, minLength)) return false;

  if (checkType === "text") {
    if (value.startWith(" ") || !isValidText(value)) return false;
  }
  if (checkType === "number") {
    if (value.startWith(" ") || !isValidNumber(value)) return false;
  }
  if (name === "userName") {
    if (value.startWith(" ") || !isValidUserName(value)) return false;
  }
  return true;
};

// specific validation for form elements

export const specificValidation = (name: string, inputState: string) => {
  switch (name) {
    case "userName":
      return inputState ? ValidationMsg.invalidUserName(inputState) : "";
    case "mobile":
      return inputState ? ValidationMsg.invalidMobile(inputState) : "";
    case "email":
      return inputState ? ValidationMsg.invalidEmail(inputState) : "";
    default:
      return "";
  }
};
