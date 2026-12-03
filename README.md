# UMC 스터디

UMC 가톨릭대학교 11기 Product Engineering Web 파트 스터디 기록입니다. 매주 워크북을 읽고 FE와 BE 미션을 하나씩 했습니다.

FE는 2주차에 만든 영화 목록 화면 UMCine를 10주차까지 이어서 키웠고, 지금은 https://umcine-xi.vercel.app 에 배포되어 있습니다. BE는 3~4주차에 도서 대여 API로 Spring Boot를 익히고, 5주차부터 영화 평점 API를 새로 만들어 UMCine와 연결했습니다.

| 주차 | FE | BE | 제출 |
| --- | --- | --- | --- |
| 0 | [HTML, CSS, JavaScript 기초](0-FE) | [클라이언트, 서버, HTTP](0-BE) | |
| 1 | [TypeScript](1-FE) | [데이터 모델링과 ERD](1-BE) | [#8](https://github.com/UMC-CUK-11th/PE_Web/pull/8) |
| 2 | [React 컴포넌트와 상태](2-FE) | [SQL과 JOIN](2-BE) | [#27](https://github.com/UMC-CUK-11th/PE_Web/pull/27) |
| 3 | [TanStack Router, Tailwind CSS](3-FE) | [Spring Boot와 JDBC](3-BE) | [#42](https://github.com/UMC-CUK-11th/PE_Web/pull/42) |
| 4 | [Web Storage와 Zustand](4-FE) | [JPA와 DTO](4-BE) | [#61](https://github.com/UMC-CUK-11th/PE_Web/pull/61) |
| 5 | [TMDB API 연동](5-FE) | [평점 조회와 CORS](5-BE) | [#77](https://github.com/UMC-CUK-11th/PE_Web/pull/77) |
| 6 | [TanStack Query로 조회](6-FE) | [회원가입과 평점 저장](6-BE) | [#94](https://github.com/UMC-CUK-11th/PE_Web/pull/94) |
| 7 | [회원가입과 내 정보 화면](7-FE) | [JWT 로그인](7-BE) | [#109](https://github.com/UMC-CUK-11th/PE_Web/pull/109) |
| 8 | [로그인, 평점, 즐겨찾기 연동](8-FE) | [즐겨찾기와 트랜잭션](8-BE) | [#122](https://github.com/UMC-CUK-11th/PE_Web/pull/122) |
| 9 | [Next.js App Router로 이전](9-FE) | [Swagger 문서와 테스트](9-BE) | [#137](https://github.com/UMC-CUK-11th/PE_Web/pull/137) |
| 10 | [Vercel 배포](10-FE) | [운영 설정 분리와 JAR 빌드](10-BE) | [#150](https://github.com/UMC-CUK-11th/PE_Web/pull/150) |

제출 PR에는 필수 미션만 들어 있고, 이 저장소에는 스터디 실습과 선택 미션까지 모두 있습니다.

## 폴더 구조

```text
N-FE, N-BE      N주차 프론트엔드, 백엔드
├── 스터디/      워크북을 따라 한 실습
└── 과제/        미션, 미니 실습, 트러블 슈팅
docs/images/    주차별 README에 쓴 캡처
```

5주차부터는 앞 주차 프로젝트를 복사해서 이어 만들었기 때문에 주차 폴더마다 그 시점의 전체 코드가 들어 있습니다.

## 사용 기술

- FE  TypeScript, React 19, Vite, TanStack Router, TanStack Query, Zustand, Tailwind CSS, ky, Next.js 16
- BE  Java 21, Spring Boot 3.5, JDBC, Spring Data JPA, MySQL 8, JWT(jjwt), springdoc-openapi, H2

## 실행

실행 방법은 주차별 README에 있습니다. 공통으로 필요한 것은 아래와 같습니다.

- Node.js와 pnpm, JDK 21, MySQL 8 (`127.0.0.1:3307`, root 비밀번호 없음)
- TMDB를 쓰는 5주차 이후 FE는 `.env.example`을 `.env.local`로 복사하고 TMDB 읽기 토큰을 넣습니다.
- 7주차 이후 BE는 실행할 때 환경 변수 `JWT_SECRET`(32자 이상)이 필요합니다.
