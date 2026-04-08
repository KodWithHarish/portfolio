import { NextResponse } from "next/server";
import { createJwtToken, isValidEmail } from "@/lib/auth";
import { setAuthCookie } from "@/lib/auth-cookie";
import { findUserByEmail, newUserId, readUsers, writeUsers } from "@/lib/user-store";

type GoogleTokenInfo = {
  email?: string;
  name?: string;
  email_verified?: string;
};

async function verifyGoogleCredential(credential: string) {
  const url = `https://oauth2.googleapis.com/tokeninfo?id_token=${credential}`;
  const response = await fetch(url);
  if (!response.ok) return null;
  const data = (await response.json()) as GoogleTokenInfo;
  if (!data.email || data.email_verified !== "true") return null;
  return {
    email: data.email.toLowerCase(),
    name: data.name || data.email.split("@")[0],
  };
}

export async function POST(req: Request) {
  try {
    const { credential, email, name } = await req.json();

    let profile: { email: string; name: string } | null = null;

    if (credential) {
      profile = await verifyGoogleCredential(String(credential));
    } else if (email) {
      const normalizedEmail = String(email).trim().toLowerCase();
      if (!isValidEmail(normalizedEmail)) {
        return NextResponse.json({ message: "Invalid Google email." }, { status: 400 });
      }
      profile = {
        email: normalizedEmail,
        name: String(name ?? normalizedEmail.split("@")[0]).trim() || "Google User",
      };
    }

    if (!profile) {
      return NextResponse.json(
        { message: "Google authentication failed. Check your Google client setup." },
        { status: 401 }
      );
    }

    let user = await findUserByEmail(profile.email);
    if (!user) {
      const users = await readUsers();
      user = {
        id: newUserId(),
        name: profile.name,
        email: profile.email,
        passwordHash: "",
        provider: "google" as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      users.push(user);
      await writeUsers(users);
    }

    const token = createJwtToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    const response = NextResponse.json({
      message: "Google login successful.",
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
    setAuthCookie(response, token);
    return response;
  } catch {
    return NextResponse.json({ message: "Unable to login with Google." }, { status: 500 });
  }
}

