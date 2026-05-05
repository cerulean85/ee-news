# Concept
- 서비스명: EE News

## 핵심 기능
- RSS feed reader
	- 사용자가 RSS 주소를 입력하면 DB에 저장
	- RSS에 등록된 기사들을 리스트로 보여줌
	- 기사 제목을 누르면 기사 본문을 보여줌
	- 기사 본문은 새 탭에서 열림	

## Tech Stack
- Next.js로 프로덕트 앱 구현 (react framework)
- neon db 사용 (postgresql)
- shadcn ui 사용 (react components)
- Tailwind CSS
- Auth 구현 (google)

## Implementation
- 회원가입, 로그인 구현
	- google 소셜 로그인
- 로그아웃 및 회원탈퇴 구현
	- 반드시 사용자의 확인을 받은 후 진행
	- DB에서 회원정보 삭제	
- 이용약관 및 개인정보처리방침 구현
	- 모바일 최적화 
- 소스코드는 한 파일에 500줄이 넘지 않도록 구현
- 디렉토리는 FSD (Feature Slice Directory) 구조를 사용할 것
- 아이콘으로는 이모지로 대충 떼우지 말 것
- 파비콘도 만들 것
- 라이트 모드, 다크 모드 구현
	- 다크 모드는 블랙 계열로 구현
- 모바일에 UI 최적화해야 함
