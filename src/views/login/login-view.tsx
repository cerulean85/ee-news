import Link from "next/link";
import { Newspaper } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/shared/ui/card";
import { SignInWithGoogleButton } from "@/features/auth/sign-in-button";

export function LoginView() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Newspaper className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">EE News</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            관심있는 RSS 피드를 한 곳에서 읽어보세요
          </p>
        </div>

        <Card>
          <CardHeader className="text-center">
            <h2 className="text-lg font-semibold">로그인 / 회원가입</h2>
            <p className="text-sm text-muted-foreground">
              계정이 없다면 자동으로 가입됩니다
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <SignInWithGoogleButton />
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          계속 진행 시{" "}
          <Link
            href="/terms"
            className="underline underline-offset-2 hover:text-foreground"
          >
            이용약관
          </Link>{" "}
          및{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-2 hover:text-foreground"
          >
            개인정보처리방침
          </Link>
          에 동의하게 됩니다.
        </p>
      </div>
    </main>
  );
}
