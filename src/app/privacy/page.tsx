import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/shared/ui/button";

export const metadata = {
  title: "개인정보처리방침 — EE News",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6">
      <div className="mb-5 flex items-center gap-2">
        <Button asChild variant="ghost" size="icon" aria-label="뒤로 가기">
          <Link href="/">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <h1 className="text-lg font-bold tracking-tight">개인정보처리방침</h1>
      </div>

      <article className="space-y-6 text-sm leading-relaxed text-foreground/90">
        <p>
          EE News(이하 &ldquo;서비스&rdquo;)는 이용자의 개인정보를 중요하게
          생각하며, 「개인정보 보호법」을 준수합니다.
        </p>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">1. 수집하는 개인정보 항목</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Google 소셜 로그인을 통해 제공받는 이름, 이메일, 프로필 이미지</li>
            <li>이용자가 등록한 RSS 피드 주소</li>
            <li>접속 일시, 서비스 이용 기록</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">2. 개인정보의 이용 목적</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>회원 식별 및 로그인 유지</li>
            <li>구독 피드 관리 및 콘텐츠 제공</li>
            <li>서비스 운영 및 개선</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">3. 보유 및 이용 기간</h2>
          <p>
            이용자가 회원 탈퇴를 요청한 즉시 모든 개인정보와 등록한 피드 정보를
            지체 없이 파기합니다. 단, 관계 법령에 따라 보존이 필요한 경우 해당
            기간 동안 안전하게 보관 후 파기합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">4. 제3자 제공</h2>
          <p>
            서비스는 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">5. 이용자의 권리</h2>
          <p>
            이용자는 언제든지 본인의 개인정보를 조회·수정할 수 있으며, 회원
            탈퇴를 통해 모든 정보의 삭제를 요청할 수 있습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">6. 안전성 확보 조치</h2>
          <p>
            서비스는 HTTPS 통신, 암호화된 인증 토큰, 데이터베이스 접근 통제
            등을 통해 개인정보를 안전하게 관리합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">7. 문의처</h2>
          <p>
            개인정보 관련 문의는{" "}
            <a
              href="mailto:zhwan85@gmail.com"
              className="underline underline-offset-2"
            >
              zhwan85@gmail.com
            </a>{" "}
            으로 연락 주시기 바랍니다.
          </p>
        </section>

        <p className="text-xs text-muted-foreground">최종 개정일: 2026-05-04</p>
      </article>
    </main>
  );
}
