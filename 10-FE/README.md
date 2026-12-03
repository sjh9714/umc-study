# 10주차 FE

UMCine를 Vercel에 배포했습니다. 배포 주소는 https://umcine-xi.vercel.app 입니다.

- 이 저장소를 Vercel에 연결하고 Root Directory를 `10-FE/과제/미션/umcine`로 지정했습니다. `main`에 푸시하면 자동으로 다시 배포됩니다.
- 9주차까지는 TMDB 토큰을 `NEXT_PUBLIC_` 환경 변수로 써서 빌드 결과물에 토큰이 그대로 들어갔습니다. 배포 전에 `src/app/api/tmdb` Route Handler를 두고 토큰은 서버에서만 붙이도록 바꿨습니다. 화면에서 쓰는 조회 3개만 열려 있습니다.
- 로그인, 평점, 즐겨찾기는 UMC 워크북 참조 서버(`https://workbook.devnoco.com/v8`)에 연결했습니다.
- 홈 제목을 "지금 인기 있는 영화"로 바꿔 자동 배포를 확인했습니다.

![배포한 UMCine 홈 화면](../docs/images/week-10-fe.png)

## 실행

```bash
cd 과제/미션/umcine
cp .env.example .env.local   # TMDB_ACCESS_TOKEN, NEXT_PUBLIC_API_BASE_URL 입력
pnpm install
pnpm dev    # http://localhost:5173
pnpm build
pnpm test
```
