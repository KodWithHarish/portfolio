"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/app/components/auth/AuthShell";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    setLoading(true);
    setMessage("");

    const passwordError = validateStrongPassword(password);
    if (passwordError) {
      setMessage(passwordError);
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Password and confirm password must match.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, confirmPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Signup failed.");
        return;
      }

      router.push("/auth/login");
    } catch {
      setMessage("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create Account"
      subtitle="Sign up with name, email, and strong password."
    >
      <form onSubmit={submit} className="space-y-4">
        <label className="auth-label block">
          Name
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="auth-input mt-1"
            placeholder="Your name"
          />
        </label>

        <label className="auth-label block">
          Email ID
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
          Password
          <input
            type="password"
            required
            minLength={8}
            pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            placeholder="Re-enter password"
          />
        </label>

        <p className="auth-subtitle text-xs">
          Use at least 8 characters with uppercase, lowercase, number, and symbol.
        </p>

        {message ? <p className="auth-error text-sm">{message}</p> : null}

        <button disabled={loading} className="auth-btn w-full" type="submit">
          {loading ? "Creating account..." : "Signup"}
        </button>
      </form>

      <div className="mt-6 flex gap-4 text-sm">
        <Link href="/auth/login" className="auth-link">
          Go to Login
        </Link>
      </div>
    </AuthShell>
  );
}
