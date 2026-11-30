# 9주차 FE

UMCine를 Vite와 TanStack Router에서 Next.js 16 App Router로 옮겼습니다.

- 화면 컴포넌트는 거의 그대로 두고, 주소와 레이아웃을 `src/app` 규칙에 맞게 다시 짰습니다. 로그인이 필요한 화면은 `(protected)` 레이아웃 아래에 있습니다.
- `page.tsx`는 서버 컴포넌트로 두고 `metadata`만 적은 뒤, 상태를 쓰는 화면을 불러옵니다. `useSearchParams`를 쓰는 화면은 `Suspense`로 감쌌습니다.
- 토큰이 localStorage에 있어서 서버는 로그인 여부를 모릅니다. 토큰을 다 읽기 전에는 로그인 화면으로 보내지 않게 해서 `/my`를 새로고침하면 튕기던 문제를 막았습니다.
- 환경 변수는 `VITE_`에서 `NEXT_PUBLIC_`으로 바꿨습니다.

![Next.js로 옮긴 뒤 상세 화면](../docs/images/week-09-fe.png)

## 실행

```bash
cd 과제/미션/umcine
cp .env.example .env.local   # TMDB 읽기 토큰, BE 주소 입력
pnpm install
pnpm dev    # http://localhost:5173
pnpm build
pnpm test
```
