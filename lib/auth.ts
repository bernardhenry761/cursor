import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME } from "@/lib/constants";

const encoder = new TextEncoder();

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error(
      "Missing JWT_SECRET. Copy .env.example to .env and set a long random JWT_SECRET."
    );
  }
  return encoder.encode(secret);
}

export type AuthToken = {
  sub: string; // userId
  email: string;
};

export async function signAuthToken(payload: AuthToken) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(getJwtSecret());
}

export async function verifyAuthToken(token: string) {
  const { payload } = await jwtVerify(token, getJwtSecret());
  return payload as unknown as AuthToken & { exp: number; iat: number };
}

export async function getAuthFromCookies(): Promise<AuthToken | null> {
  const jar = await cookies();
  const token = jar.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const payload = await verifyAuthToken(token);
    return { sub: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}

