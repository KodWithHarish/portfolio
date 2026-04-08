import { NextResponse } from "next/server";
import {
  hashPassword,
  isValidEmail,
  validatePassword,
} from "@/lib/auth";
import { findUserByEmail, newUserId, readUsers, writeUsers } from "@/lib/user-store";

export async function POST(req: Request) {
  try {
    const { name, email, password, confirmPassword } = await req.json();

    const trimmedName = String(name ?? "").trim();
    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    const plainPassword = String(password ?? "");
    const plainConfirm = String(confirmPassword ?? "");

    if (trimmedName.length < 2) {
      return NextResponse.json(
        { message: "Name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!isValidEmail(normalizedEmail)) {
      return NextResponse.json({ message: "Please enter a valid email." }, { status: 400 });
    }

    const passwordError = validatePassword(plainPassword);
    if (passwordError) {
      return NextResponse.json({ message: passwordError }, { status: 400 });
    }

    if (plainPassword !== plainConfirm) {
      return NextResponse.json(
        { message: "Password and confirm password must match." },
        { status: 400 }
      );
    }

    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      return NextResponse.json({ message: "Email already registered." }, { status: 409 });
    }

    const users = await readUsers();
    const user = {
      id: newUserId(),
      name: trimmedName,
      email: normalizedEmail,
      passwordHash: hashPassword(plainPassword),
      provider: "local" as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    users.push(user);
    await writeUsers(users);

    return NextResponse.json(
      {
        message: "Signup successful. Redirecting to login.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ message: "Unable to create account." }, { status: 500 });
  }
}
