import type { ReactNode } from "react";
import Image from "next/image";
import ThemeToggle from "@/app/components/theme/ThemeToggle";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function AuthShell({ title, subtitle, children }: Props) {
  return (
    <main className="relative mx-auto min-h-screen max-w-6xl px-4 py-8 md:px-8">
      <div className="pointer-events-none absolute -left-12 top-12 h-52 w-52 rounded-full bg-emerald-400/20 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute right-2 top-10 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute bottom-12 left-1/3 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl animate-pulse" />

      <div className="mb-6 flex items-center justify-end">
        <ThemeToggle />
      </div>

      <section className="auth-shell grid overflow-hidden rounded-3xl border shadow-[0_25px_80px_rgba(2,6,23,0.16)] backdrop-blur-xl md:grid-cols-2">
        <div className="hidden md:flex md:flex-col md:justify-between md:bg-gradient-to-br md:from-emerald-500 md:via-cyan-500 md:to-blue-700 md:p-10">
          <div>
            <h2 className="text-3xl font-semibold text-white">Identity Gateway</h2>
            <p className="mt-3 text-emerald-50">
              Unified auth for email/password plus trusted third-party verification.
            </p>
          </div>
          <Image
            src="/auth-illustration.svg"
            alt="Authentication illustration"
            width={640}
            height={427}
            className="mt-6 w-full rounded-2xl border border-white/30 bg-white/10 p-4 shadow-lg"
          />
        </div>

        <div className="auth-card-enter p-6 md:p-10">
          <h1 className="auth-title text-3xl font-bold">{title}</h1>
          <p className="auth-subtitle mt-2 text-sm">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
      </section>
    </main>
  );
}
