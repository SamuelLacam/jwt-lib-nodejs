import base64 from "base64-url";
import { sign } from "./utils.js";

export function encode(payload: object, secret: string) {
  let jwt: string;

  const encodedHeader = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"; // { "alg": "HS256",  "typ": "JWT" }
  const encodedPayload = base64.encode(JSON.stringify(payload));

  const signature = sign(`${encodedHeader}.${encodedPayload}`, secret);

  jwt = `${encodedHeader}.${encodedPayload}.${signature}`;
  return jwt;
}
