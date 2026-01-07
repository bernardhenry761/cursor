import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { AUTH_COOKIE_NAME } from "@/lib/constants";
import { verifyAuthToken } from "@/lib/auth";

export async function requireUser() {
  const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  let payload: { sub: string; email: string };
  try {
    payload = await verifyAuthToken(token);
  } catch {
    return null;
  }
  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    include: { subscription: true },
  });
  if (!user) return null;
  const isPremium = user.subscription?.status === "PREMIUM";
  return {
    user: { id: user.id, email: user.email },
    isPremium,
  };
}

