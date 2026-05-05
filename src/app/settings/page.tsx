import { redirect } from "next/navigation";
import { auth } from "@/shared/auth";
import { Header } from "@/widgets/header/header";
import { SettingsView } from "@/views/settings/settings-view";

export const metadata = {
  title: "설정 — EE News",
};

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  return (
    <>
      <Header />
      <SettingsView
        user={{
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
        }}
      />
    </>
  );
}
