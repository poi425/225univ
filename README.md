# univ225 — Vercel + Supabase 설정

폴더 안 파일
- `index.html` — 앱
- `shim.js` — Supabase 저장·로그인 연결
- `config.js` — 내 Supabase 주소와 키 (직접 채우기)
- `schema.sql` — 저장 테이블 만들기

## 1. Supabase 프로젝트 만들기
1. supabase.com 가입 → New project (지역은 Northeast Asia (Seoul) 추천)
2. 왼쪽 **SQL Editor** → `schema.sql` 내용 전체 붙여넣기 → **Run**
3. **Project Settings → API**에서 `Project URL`과 `anon public` 키를 복사해서 `config.js`에 넣기
   (anon 키는 공개돼도 괜찮은 키예요. `service_role` 키는 절대 넣지 마세요)

## 2. 구글 로그인 켜기
1. console.cloud.google.com → 새 프로젝트 → **API 및 서비스 → OAuth 동의 화면** 설정 (외부, 앱 이름만 넣고 저장)
2. **사용자 인증 정보 → OAuth 클라이언트 ID 만들기** → 유형: 웹 애플리케이션
   - 승인된 리디렉션 URI: `https://<내 프로젝트>.supabase.co/auth/v1/callback`
3. 나온 클라이언트 ID / 보안 비밀을 Supabase **Authentication → Sign In / Providers → Google**에 넣고 켜기

## 3. Vercel에 올리기
1. github.com에 새 저장소 만들기 → 이 폴더의 파일 4개를 그대로 업로드 (Add file → Upload files)
2. vercel.com → GitHub로 가입 → **Add New → Project** → 그 저장소 Import → 설정 건드리지 말고 **Deploy**
3. 나온 주소(예: `univ225.vercel.app`)를 복사

## 4. 주소 연결 마무리
Supabase **Authentication → URL Configuration**
- Site URL: `https://univ225.vercel.app`
- Redirect URLs에도 같은 주소 추가

## 5. 원고 옮기기
1. 지금 쓰던 claude.ai 앱에서 **백업 저장**
2. 새 주소에서 구글 로그인 → **백업 열기**로 그 파일 선택

## 나만 쓰게 잠그기 (추천)
처음 로그인까지 마친 뒤 Supabase **Authentication → Sign In / Providers**에서
**Allow new users to sign up**을 끄면 다른 사람은 가입할 수 없어요.
공유 링크(책 보기)는 로그인 없이 계속 열려요.

고칠 때는 GitHub에서 파일을 바꾸면 Vercel이 자동으로 다시 배포해요.
