# EE News

RSS 피드 리더 — Next.js + Neon + shadcn/ui + Google OAuth

## 기능

- Google 소셜 로그인 / 로그아웃 / 회원 탈퇴
- RSS 피드 등록 / 삭제
- 피드별 기사 목록 보기 (본문은 새 탭에서 열림)
- 라이트 / 다크 모드 (블랙 계열 다크)
- 모바일 최적화 UI
- 이용약관 / 개인정보처리방침 페이지

## Tech Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS + shadcn/ui (new-york, neutral)
- Auth.js v5 + Google Provider
- Drizzle ORM + Neon Postgres (HTTP driver)
- fast-xml-parser (RSS / Atom / RDF 지원)

## FSD 구조

```
src/
├── app/        # Next.js App Router (페이지/API 진입점만)
├── views/      # 페이지 단위 화면 컴포넌트
├── widgets/    # 조합형 UI 블록 (Header, FeedList, ArticleList)
├── features/   # 사용자 액션 단위 (add-feed, delete-feed, auth, theme-toggle …)
├── entities/   # 도메인 타입 (feed, article, user)
└── shared/     # ui, lib, db, auth, config
```

## 개발 시작하기

```bash
# 1) 의존성 설치 (이미 완료된 상태로 커밋되어 있으면 생략)
npm install

# 2) 환경변수 설정
cp .env.example .env.local
# .env.local 의 값들을 실제 값으로 채워주세요
#  - DATABASE_URL: Neon 콘솔의 Connection string (pooler 권장)
#  - AUTH_SECRET:  openssl rand -base64 32
#  - AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET: Google Cloud OAuth 클라이언트

# 3) DB 스키마 적용
npx drizzle-kit push

# 4) 개발 서버 실행
npm run dev
# → http://localhost:3000
```

### Google OAuth 콜백 URL

Google Cloud Console > OAuth 2.0 Client > 승인된 리디렉션 URI에 다음을 등록:

```
http://localhost:3000/api/auth/callback/google
```

배포 시에는 운영 도메인의 동일 경로를 추가로 등록하세요.
