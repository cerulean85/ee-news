import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/shared/ui/button";

export const metadata = {
  title: "이용약관 — EE News",
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6">
      <div className="mb-5 flex items-center gap-2">
        <Button asChild variant="ghost" size="icon" aria-label="뒤로 가기">
          <Link href="/">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <h1 className="text-lg font-bold tracking-tight">이용약관</h1>
      </div>

      <article className="prose prose-sm max-w-none space-y-6 text-sm leading-relaxed text-foreground/90">
        <section className="space-y-2">
          <h2 className="text-base font-semibold">제1조 (목적)</h2>
          <p>
            본 약관은 EE News(이하 &ldquo;서비스&rdquo;)가 제공하는 RSS 피드
            리더 서비스의 이용에 관한 조건과 절차, 회사와 이용자의 권리·의무
            및 책임 사항을 규정함을 목적으로 합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">제2조 (정의)</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              &ldquo;이용자&rdquo;란 본 약관에 동의하고 서비스를 이용하는
              자를 의미합니다.
            </li>
            <li>
              &ldquo;피드&rdquo;란 이용자가 등록한 RSS/Atom 형식의 콘텐츠
              주소를 의미합니다.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">제3조 (회원가입 및 계정)</h2>
          <p>
            서비스는 Google 계정을 통한 소셜 로그인으로 회원가입과 로그인을
            제공하며, 이용자는 언제든 회원 탈퇴를 신청할 수 있습니다. 탈퇴 시
            회원 정보 및 등록한 피드 데이터는 즉시 삭제됩니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">제4조 (서비스의 제공)</h2>
          <p>
            서비스는 이용자가 등록한 RSS 주소의 콘텐츠를 가져와 목록과 본문
            링크 형태로 제공합니다. 기사 본문 자체의 저작권은 각 발행처에
            귀속됩니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">제5조 (이용자의 의무)</h2>
          <p>
            이용자는 타인의 권리를 침해하거나 법령에 위반되는 RSS 주소를
            등록·이용해서는 안 됩니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">제6조 (책임의 제한)</h2>
          <p>
            서비스는 이용자가 등록한 RSS 발행처의 콘텐츠 정확성·합법성에 대해
            보증하지 않으며, 발행처 사정으로 인한 콘텐츠 변경·삭제에 책임지지
            않습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold">제7조 (약관의 변경)</h2>
          <p>
            서비스는 필요한 경우 약관을 변경할 수 있으며, 변경 시 서비스 내
            공지를 통해 안내합니다.
          </p>
        </section>

        <p className="text-xs text-muted-foreground">최종 개정일: 2026-05-04</p>
      </article>
    </main>
  );
}
