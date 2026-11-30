# 5주차 BE

영화 평점 서비스 API를 새로 시작했습니다. 이후 9주차까지 이 프로젝트를 이어서 키웁니다.

- `GET /members/email/{email}`, `GET /members/nickname/{nickname}`로 중복을 확인하고, `GET /members/{memberId}/ratings`로 회원별 평점을 조회합니다.
- FE(`localhost:5173`)에서 부를 수 있게 CORS를 열었습니다. `스터디/mock-frontend`는 CORS 설정 전후를 비교해 본 간단한 HTML입니다.
- DB 스키마와 시드는 `sql/`에 있고, 테스트는 별도 DB `umc_movie_test`를 씁니다.

![회원별 평점 조회](../docs/images/week-05-be.png)

## 실행

MySQL 8을 `127.0.0.1:3307`에 띄우고 `sql/schema.sql`, `sql/seed.sql`을 실행합니다.

```bash
cd 과제/미션/movie
./gradlew bootRun   # http://localhost:8080
./gradlew test
```
