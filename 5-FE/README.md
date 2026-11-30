# 5주차 FE

UMCine의 영화 목록, 검색, 상세를 TMDB API 데이터로 바꿨습니다.

- 처음에는 `fetch`로 만들고, 기본 주소와 인증 헤더 같은 공통 설정은 `ky` 인스턴스로 옮겼습니다.
- 로딩, 오류, 검색 결과 없음, 포스터 없음을 화면마다 따로 처리했습니다.
- `/my` 화면에서 5주차 BE의 회원 API를 호출합니다.
- 테스트는 TMDB와 BE 응답을 가짜 서버로 대신해서 토큰 없이 돕니다.

![영화 목록](../docs/images/week-05-fe.png)

## 실행

```bash
cd 과제/미션/umcine
cp .env.example .env.local   # TMDB 읽기 토큰 입력
pnpm install
pnpm dev    # http://localhost:5173
pnpm test
```
