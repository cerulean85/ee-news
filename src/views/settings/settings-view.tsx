import { ArrowLeft, LogOut } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { DeleteAccountCard } from "@/features/delete-account/delete-account-card";
import { signOutAction } from "@/features/auth/actions";

type Props = {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
};

export function SettingsView({ user }: Props) {
  const initial = (user.name ?? user.email ?? "?").charAt(0).toUpperCase();

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-6">
      <div className="mb-5 flex items-center gap-2">
        <Button asChild variant="ghost" size="icon" aria-label="뒤로 가기">
          <Link href="/">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <h1 className="text-lg font-bold tracking-tight">설정</h1>
      </div>

      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle>계정 정보</CardTitle>
            <CardDescription>
              Google 계정으로 로그인되어 있습니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                {user.image && (
                  <AvatarImage src={user.image} alt={user.name ?? "user"} />
                )}
                <AvatarFallback>{initial}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {user.name ?? "사용자"}
                </p>
                {user.email && (
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                )}
              </div>
              <form action={signOutAction}>
                <Button type="submit" variant="outline" size="sm" className="gap-2">
                  <LogOut className="h-4 w-4" />
                  로그아웃
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>약관 및 정책</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button asChild variant="outline" className="justify-between">
              <Link href="/terms">이용약관</Link>
            </Button>
            <Button asChild variant="outline" className="justify-between">
              <Link href="/privacy">개인정보처리방침</Link>
            </Button>
          </CardContent>
        </Card>

        <DeleteAccountCard />
      </div>
    </main>
  );
}
