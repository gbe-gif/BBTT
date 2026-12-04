# 빡통 테토 삼형제의 애지중지 막내입니다
삼형제와 가족, 주요 장소를 소개하는 SFW 홈페이지입니다.

## 로컬 실행
Node.js 22 이상에서 `npm ci` 후 `npm run dev`로 실행합니다.
`npm run build`로 타입 검사와 빌드를 진행하고 `npm run preview`로 결과를 확인합니다.

## Cloudflare Pages
Git 연동 시 BBTT 저장소의 main 브랜치와 루트 디렉터리를 선택합니다.
빌드 명령은 `npm run build`, 출력 디렉터리는 `dist`입니다.
기존 Pages 프로젝트에 CLI로 시험 배포할 때는 `npx wrangler pages deploy dist --project-name bbtt --branch sfw-preview`를 실행합니다.

## 이미지
실제 사용하는 이미지 파일은 public/images에 있고, 캐릭터별 갤러리의 표시 순서는 src/gallery.ts에서 관리합니다.
