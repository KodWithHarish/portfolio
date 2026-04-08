import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Dashboard from "@/app/components/dashboard/DashBoard";
import { AUTH_COOKIE_NAME } from "@/lib/auth-cookie";
import { verifyJwtToken } from "@/lib/auth";
import BirthdayPage from "./page";

export default async function DashboardPage() {
  // const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;

  // if (!token || !verifyJwtToken(token)) {
  //   redirect("/auth/login");
  // }

  return <BirthdayPage />;
}

