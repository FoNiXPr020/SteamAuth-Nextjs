import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "your-secret-key"
);

export async function createSession(user: any) {
  // Create a JWT token
  const token = await new SignJWT({ user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(JWT_SECRET);

  // Set the token as a cookie
  await cookies().set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 1 day
    path: "/",
  });

  return token;
}

export async function getSession() {
  const sessionCookies = await cookies();
  const token = sessionCookies.get("session")?.value;

  if (!token) return null;

  try {
    const verified = await jwtVerify(token, JWT_SECRET);
    return verified.payload.user;
  } catch (error) {
    return null;
  }
}

export async function logout() {
  const sessionCookies = await cookies();
  await sessionCookies.delete("session");
}
