import CryptoJS from "crypto-js";

const SECRET_KEY =
  process.env.NEXT_PUBLIC_CRYPTO_SECRET || "cjewiujnuiybvtvbyuinytcrxcv";

export function encryptData(data: unknown): string {
  try {
    const text = JSON.stringify(data);
    
    const encrypted = CryptoJS.AES.encrypt(text, SECRET_KEY).toString();

    return encodeURIComponent(encrypted);
  } catch (error) {
    console.error("Encryption failed:", error);
    return "";
  }
}

export function decryptData<T = any>(encrypted: string): T | null {
  try {
    const bytes = CryptoJS.AES.decrypt(
      decodeURIComponent(encrypted),
      SECRET_KEY
    );

    const decryptedText = bytes.toString(CryptoJS.enc.Utf8);

    return JSON.parse(decryptedText) as T;
  } catch (error) {
    console.error("Decryption failed:", error);
    return null;
  }
}
