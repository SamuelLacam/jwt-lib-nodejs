import base64 from "base64-url";
import { sign } from "./utils.js";

// export function decode(token: string, secret: string) {}

export function verify(token: string, secret: string): object {
  const [encodedHeader, encodedPayload, signature] = token.split(".");

  const calculSignature = sign(`${encodedHeader}.${encodedPayload}`, secret);
  if (calculSignature !== signature) {
    throw new Error("Invalid Token: signature doesn't match");
  }

  const payload = JSON.parse(base64.decode(encodedPayload));
  if (payload.exp && payload.exp < Date.now()) {
    throw new Error("Invalid Token: token has expired");
  }

  return payload;
}
