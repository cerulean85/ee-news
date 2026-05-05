import { redirect } from "next/navigation";
import { auth } from "@/shared/auth";
import { ensureUserExists } from "@/shared/auth/ensure-user";
import { Header } from "@/widgets/header/header";
import { HomeView } from "@/views/home/home-view";

export default async function HomePage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  await ensureUserExists(session.user);
  return (
    <>
      <Header />
      <HomeView userId={session.user.id} />
    </>
  );
}
