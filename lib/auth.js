import crypto from "crypto";

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "admin123";
}

export function createToken() {
  return crypto.createHash("sha256").update(`sto-autosvet:${getAdminPassword()}`).digest("hex");
}

export function isValidToken(token) {
  const expected = createToken();
  if (typeof token !== "string" || token.length !== expected.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

export function checkAuth(request) {
  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  return isValidToken(token);
}
