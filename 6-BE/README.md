# 6주차 BE

회원가입과 평점 등록, 수정, 삭제 API를 만들었습니다.

- `POST /members`로 가입합니다. 비밀번호는 bcrypt로 해시해서 저장합니다.
- `POST /members/{memberId}/ratings`, `PATCH`, `DELETE /members/{memberId}/ratings/{ratingId}`
- 모든 응답을 `isSuccess`, `code`, `message`, `result` 형식으로 맞추고, 예외는 `GlobalExceptionHandler`에서 한곳에 모아 처리합니다.
- 같은 영화에 두 번 평점을 남기면 409, 남의 평점을 고치면 403을 돌려줍니다.

![평점 등록](../docs/images/week-06-be.png)

## 실행

```bash
cd 과제/미션/movie
./gradlew bootRun   # http://localhost:8080
./gradlew test
```
