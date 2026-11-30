# 8주차 BE

즐겨찾기와 영화 기록 API를 만들고 트랜잭션을 확인했습니다.

- `POST /favorites`, `GET /favorites`, `GET /favorites/{movieId}`, `DELETE /favorites/{movieId}`
- `POST /movie-records`는 평점과 즐겨찾기를 한 번에 저장합니다. `@Transactional`을 빼면 즐겨찾기 저장이 실패해도 평점이 남는 것을 테스트로 확인했습니다.
- 본문 없이 요청하면 Spring 기본 오류 형식이 나가던 문제를 찾아 400 `COMMON4002` 공통 응답으로 바꿨습니다.

![즐겨찾기 목록](../docs/images/week-08-be.png)

## 실행

```bash
cd 과제/미션/movie
JWT_SECRET=32자-이상의-아무-문자열 ./gradlew bootRun   # http://localhost:8080
./gradlew test
```
