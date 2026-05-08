// Email validation regex : matches standard email format (eg: example@domain.com)
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// Matches only digits (0-9)
const numberRegex = /^\d*$/;

// Matches only alphabets (both uppercase and lowercase) and spaces
const textRegex = /^[A-Za-z\s]*$/;

// Password must be at least 8 characters , contain at least one uppercase letter, one digit, and one special character
const passwordRegex =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

// UserName can contain letters, numbers, and special characters like @ . _ - and 6 letters minimum
const userNameRegex = /^[a-zA-Z0-9@._-]{6,}$/;

const isValidEmail = (email: string): boolean => {
  return emailRegex.test(email);
};
const isValidNumber = (number: string): boolean => {
  return numberRegex.test(number);
};
const isValidText = (text: string): boolean => {
  return textRegex.test(text);
};
const isValidPassword = (password: string): boolean => {
  return passwordRegex.test(password);
};
const isValidUserName = (userName: string): boolean => {
  return userNameRegex.test(userName);
};
const isExceed = (value: string, length: number) => {
  return value.length > length ? true : false;
};
const isSubceed = (value: string, length: number) => {
  return value.length < length ? true : false;
};

export {
  isValidEmail,
  isValidNumber,
  isValidText,
  isValidPassword,
  isValidUserName,
  isExceed,
  isSubceed,
};
