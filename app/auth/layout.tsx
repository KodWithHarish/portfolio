import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE_NAME } from "@/lib/auth-cookie";
import { verifyJwtToken } from "@/lib/auth";

export default async function AuthLayout({ children }: { children: ReactNode }) {
  // const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;
  // if (token && verifyJwtToken(token)) {
  //   redirect("/dashboard");
  // }
  // return children;
}

