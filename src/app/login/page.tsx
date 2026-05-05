import { redirect } from "next/navigation";
import { auth } from "@/shared/auth";
import { LoginView } from "@/views/login/login-view";

export const metadata = {
  title: "로그인 — EE News",
};

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/");
  }
  return <LoginView />;
}
