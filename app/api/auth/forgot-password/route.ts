import { NextResponse } from "next/server";
import { hashPassword, isValidEmail, validatePassword } from "@/lib/auth";
import { readUsers, writeUsers } from "@/lib/user-store";

export async function POST(req: Request) {
  try {
    const { email, newPassword, confirmPassword } = await req.json();

    const normalizedEmail = String(email ?? "").trim().toLowerCase();
    const nextPassword = String(newPassword ?? "");
    const nextConfirm = String(confirmPassword ?? "");

    if (!isValidEmail(normalizedEmail)) {
      return NextResponse.json({ message: "Please enter a valid email." }, { status: 400 });
    }

    const passwordError = validatePassword(nextPassword);
    if (passwordError) {
      return NextResponse.json({ message: passwordError }, { status: 400 });
    }

    if (nextPassword !== nextConfirm) {
      return NextResponse.json(
        { message: "New password and confirm password must match." },
        { status: 400 }
      );
    }

    const users = await readUsers();
    const index = users.findIndex((u) => u.email.toLowerCase() === normalizedEmail);

    if (index < 0) {
      return NextResponse.json({ message: "No account found with this email." }, { status: 404 });
    }

    users[index] = {
      ...users[index],
      passwordHash: hashPassword(nextPassword),
      provider: "local",
      updatedAt: new Date().toISOString(),
    };

    await writeUsers(users);

    return NextResponse.json({
      message: "Password reset successful. Please login with your new password.",
    });
  } catch {
    return NextResponse.json({ message: "Unable to reset password." }, { status: 500 });
  }
}

