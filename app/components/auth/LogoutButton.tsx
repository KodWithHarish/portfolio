"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.localStorage.removeItem("auth_token");
    router.push("/auth/login");
  };

  return (
    <button
      onClick={logout}
      className="logout-btn text-sm font-medium transition-colors"
    >
      Logout
    </button>
  );
}
