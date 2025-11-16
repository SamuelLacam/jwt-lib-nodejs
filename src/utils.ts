import base64 from "base64-url";
import crypto from "crypto";

export function sign(data: string, secret: string) {
  const signature = crypto.createHmac("sha256", secret).update(data).digest();
  const signatureBase64 = signature.toString("base64"); // Buffer → Base64
  const signatureBase64Url = base64.escape(signatureBase64); // Base64 → Base64URL

  return signatureBase64Url;
}
