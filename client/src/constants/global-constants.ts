export class GlobalConstants {
  // to Compare the name
  public static readonly NameIdentifiers = {
    THINKUNI: "Thinkuni",
    MOBILE: "Mobile",
    EMAIL: "Email",
    PASSWORD: "Password",
  };
  // Validation Message
  public static readonly ValidationMessages = {
    IS_REQUIRED: "This field is required",
    VALID_EMAIL: " Please enter a valid email address",
    EMAIL_ALREADY_EXISTS: "Email already exists , please try another",
    VALID_MOBILE: " Please enter a valid mobile number",
    MOBILE_ALREADY_EXISTS: "Mobile number already exists , please try another",
  };

  // Common Messages
  public static readonly Messages = {
    // user
    USER_SAVE: "User information saved successfully !",
    USER_UPDATE: "User information updated successfully !",
    USER_DELETE: "User deleted successfully !",

    // Student
    STUDENT_SAVE: "Student information saved successfully !",
    STUDENT_UPDATE: "Student information updated successfully !",
    STUDENT_DELETE: "Student deleted successfully !",

    // Vendor
    VENDOR_SAVE: "Vendor information saved successfully !",
    VENDOR_UPDATE: "Vendor information updated successfully !",
    VENDOR_DELETE: "Vendor deleted successfully !",

    // Product
    PRODUCT_SAVE: " product information saved successfully !",
    PRODUCT_UPDATE: " product information updated successfully !",
    PRODUCT_DELETE: " product deleted successfully !",

    // Order
    ORDER_PLACED: "Order placed successfully !",
    ORDER_CANCELLED: "Order cancelled successfully !",
    ORDER_FAILED: "Order failed !",

    // Auth
    RESENT_WELCOME_EMAIL: "Welcome email resent successfully !",
    INVALID_CREDENTIALS: "Invalid email or password. Please try again.",

    // General
    SOMETHING_WENT_WRONG: "Something went wrong, please try again later !",
    INVALID_USERNAME : "Username must atleast be 6 characters with letters, numbers, and special characters like @ . _ -",
    INVALID_PASSWORD : "Password must be at least 8 characters , contain at least one uppercase , one digit, and one special character",
  };
}
