# 빡통 테토 삼형제의 애지중지 막내입니다
삼형제와 가족, 주요 장소를 소개하는 SFW 홈페이지입니다.

## 로컬 실행
Node.js 22 이상에서 `npm ci` 후 `npm run dev`로 실행합니다.
`npm run build`로 타입 검사와 빌드를 진행하고 `npm run preview`로 결과를 확인합니다.

## Cloudflare Pages
빌드는 `dist/bbtt/`에 HTML과 정적 파일을 생성합니다. Pages에는 상위 디렉터리인 `dist`를 업로드합니다.
운영 배포 명령은 `npx wrangler pages deploy dist --project-name bbtt --branch main`입니다.
시험 배포는 같은 명령에서 브랜치를 `sfw-preview`로 지정합니다.

공개 주소는 https://site.gbe88.uk/bbtt/ 이며, 공용 Worker가 Pages 프로덕션의 https://bbtt-bjf.pages.dev/bbtt/ 로 연결합니다.

## 이미지
실제 사용하는 이미지 파일은 public/images에 있고, 캐릭터별 갤러리의 표시 순서는 src/gallery.ts에서 관리합니다.
