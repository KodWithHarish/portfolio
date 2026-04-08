"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/app/components/auth/AuthShell";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const validateStrongPassword = (value: string) => {
    if (value.length < 8) return "Password must be at least 8 characters.";
    if (!/[a-z]/.test(value)) return "Password must include at least one lowercase letter.";
    if (!/[A-Z]/.test(value)) return "Password must include at least one uppercase letter.";
    if (!/[0-9]/.test(value)) return "Password must include at least one number.";
    if (!/[^A-Za-z0-9]/.test(value)) return "Password must include at least one symbol.";
    return null;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const passwordError = validateStrongPassword(newPassword);
    if (passwordError) {
      setMessage(passwordError);
      setLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("New password and confirm password must match.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword, confirmPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Unable to reset password.");
        return;
      }

      setMessage("Password reset successful. Redirecting to login...");
      setTimeout(() => {
        router.push("/auth/login");
      }, 1200);
    } catch {
      setMessage("Unable to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Forgot Password"
      subtitle="Reset password using your email and a new secure password."
    >
      <form onSubmit={submit} className="space-y-4">
        <label className="auth-label block">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="auth-input mt-1"
            placeholder="you@example.com"
          />
        </label>

        <label className="auth-label block">
          New Password
          <input
            type="password"
            required
            minLength={8}
            pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="auth-input mt-1"
            placeholder="8+ chars with A-z, 0-9, symbol"
          />
        </label>

        <label className="auth-label block">
          Confirm Password
          <input
            type="password"
            required
            minLength={8}
            pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="auth-input mt-1"
            placeholder="Re-enter new password"
          />
        </label>

        <p className="auth-subtitle text-xs">
          Use at least 8 characters with uppercase, lowercase, number, and symbol.
        </p>

        {message ? <p className="auth-error text-sm">{message}</p> : null}

        <button disabled={loading} className="auth-btn w-full" type="submit">
          {loading ? "Updating..." : "Reset Password"}
        </button>
      </form>

      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <Link href="/auth/login" className="auth-link">
          Go to Login
        </Link>
        <Link href="/auth/signup" className="auth-link">
          Go to Signup
        </Link>
      </div>
    </AuthShell>
  );
}
