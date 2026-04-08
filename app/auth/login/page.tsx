"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Script from "next/script";
import AuthShell from "@/app/components/auth/AuthShell";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: { credential?: string }) => void;
          }) => void;
          renderButton: (
            element: HTMLElement,
            options: { theme?: string; size?: string; shape?: string; width?: string }
          ) => void;
        };
      };
    };
  }
}

export default function LoginPage() {
  const router = useRouter();
  const googleBtnRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onGoogleCredential = async (credential?: string) => {
    if (!credential) {
      setMessage("Google login failed.");
      return;
    }

    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || "Google login failed.");
        return;
      }
      window.localStorage.setItem("auth_token", data.token);
      // router.push("/dashboard");
    } catch {
      setMessage("Google login failed.");
    } finally {
      setLoading(false);
    }
  };

  const initGoogle = () => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId || !window.google || !googleBtnRef.current) return;

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: (res) => onGoogleCredential(res.credential),
    });

    googleBtnRef.current.innerHTML = "";
    window.google.accounts.id.renderButton(googleBtnRef.current, {
      theme: "outline",
      size: "large",
      shape: "pill",
      width: "320",
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || "Login failed.");
        return;
      }

      window.localStorage.setItem("auth_token", data.token);
      // router.push("/dashboard");
    } catch {
      setMessage("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome Back"
      subtitle="Login with your email/password or Google."
    >
      <Script src="https://accounts.google.com/gsi/client" onLoad={initGoogle} />

      <form onSubmit={submit} className="space-y-4">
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="auth-input mt-1"
            placeholder="Enter password"
          />
        </label>

        {message ? <p className="auth-error text-sm">{message}</p> : null}
        <button disabled={loading} className="auth-btn w-full" type="submit">
          {loading ? "Please wait..." : "Login"}
        </button>
      </form>

      <div className="social-divider mt-6">
        <span>Or continue with</span>
      </div>

      <div className="mt-4 space-y-3">
        <div ref={googleBtnRef} />
        {!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ? (
          <p className="mt-2 text-xs text-amber-600">
            Add NEXT_PUBLIC_GOOGLE_CLIENT_ID in .env.local to enable Google button.
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <Link href="/auth/signup" className="auth-link">
          Go to Signup
        </Link>
        <Link href="/auth/forgot-password" className="auth-link">
          Forgot Password
        </Link>
      </div>
    </AuthShell>
  );
}
