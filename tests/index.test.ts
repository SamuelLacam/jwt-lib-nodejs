import { expect, it } from "vitest";
import jwt from "../src/index";

const nominalCase = {
  infos: {
    sub: "1234567890",
    name: "John Doe",
    admin: true,
    iat: 1516239022,
  },
  secret: "a-string-secret-at-least-256-bits-long",
  jwt: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30",
};

const errorCaseSignature = {
  secret: "a-string-secret-at-least-256-bits-long",
  modifiedJwt:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.kdkdkdkdkdkdhfbufbyyvfrefrffrgtodz18811654iojzuialfioj.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30",
  throwMessage: /^Invalid Token: signature doesn't match$/,
};

const errorCaseExp = {
  infos: {
    sub: "1234567890",
    name: "John Doe",
    admin: true,
    iat: 1516239022, // 18/01/2018 02:30:22
    exp: 1561806582, // 29/06/2019 13:09:42
    // exp: Date.now() + 5000,
  },
  secret: "a-string-secret-at-least-256-bits-long",
  throwMessage: /^Invalid Token: token has expired$/,
};

/**********************************************************************************************/
/* Nominal Case */

// encode
it("encode to jwt", () => {
  const encode = jwt.encode(nominalCase.infos, nominalCase.secret);
  const expectedEncoding = nominalCase.jwt;

  expect(encode).toBe(expectedEncoding);
});

// verify and decode
it("verify and decode to object", () => {
  const decode = jwt.verify(nominalCase.jwt, nominalCase.secret);
  const expectedObject = nominalCase.infos;

  expect(decode).toStrictEqual(expectedObject);
});

/**********************************************************************************************/
/* Error Case */

// signature doesn't match
it("verify a modified token", () => {
  expect(() => jwt.verify(errorCaseSignature.modifiedJwt, errorCaseSignature.secret)).toThrow(
    errorCaseSignature.throwMessage,
  );
});

// token has expired
it("verify an expired token", () => {
  const encode = jwt.encode(errorCaseExp.infos, errorCaseExp.secret);
  expect(() => jwt.verify(encode, errorCaseExp.secret)).toThrow(errorCaseExp.throwMessage);
});
