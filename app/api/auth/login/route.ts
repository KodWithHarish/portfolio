import { NextResponse } from "next/server";
import { createJwtToken, isValidEmail, verifyPassword } from "@/lib/auth";
import { setAuthCookie } from "@/lib/auth-cookie";
import { findUserByEmail } from "@/lib/user-store";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    const plainPassword = String(password ?? "");

    if (!isValidEmail(normalizedEmail)) {
      return NextResponse.json({ message: "Please enter a valid email." }, { status: 400 });
    }

    if (!plainPassword) {
      return NextResponse.json({ message: "Password is required." }, { status: 400 });
    }

    const user = await findUserByEmail(normalizedEmail);
    if (!user) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }

    if (!user.passwordHash || !verifyPassword(plainPassword, user.passwordHash)) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }

    const token = createJwtToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    const response = NextResponse.json({
      message: "Login successful.",
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
    setAuthCookie(response, token);
    return response;
  } catch {
    return NextResponse.json({ message: "Unable to login." }, { status: 500 });
  }
}

