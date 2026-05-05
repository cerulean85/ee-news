import { redirect } from "next/navigation";
import { auth } from "@/shared/auth";
import { ensureUserExists } from "@/shared/auth/ensure-user";
import { Header } from "@/widgets/header/header";
import { FeedDetailView } from "@/views/feed-detail/feed-detail-view";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function FeedDetailPage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  await ensureUserExists(session.user);
  const { id } = await params;
  return (
    <>
      <Header />
      <FeedDetailView feedId={id} userId={session.user.id} />
    </>
  );
}
