# 7주차 BE

JWT로 로그인한 사용자를 구분하게 했습니다.

- `POST /auth/login`이 Access Token을 발급합니다. 토큰은 jjwt로 만들고 서명 키는 환경 변수 `JWT_SECRET`으로 받습니다.
- `AuthInterceptor`가 기본으로 모든 경로를 막고, 회원가입과 로그인 같은 공개 경로만 열어 둡니다. 토큰에서 꺼낸 회원 ID는 요청 속성으로 넘깁니다.
- 회원 ID를 주소로 받던 API를 `GET /members/me`, `PATCH /members/me`, `POST /ratings`, `PATCH`, `DELETE /ratings/{ratingId}`로 바꿨습니다.
- 토큰이 없거나, 위조됐거나, 만료되면 각각 다른 401 코드를 돌려줍니다.

![내 정보 조회](../docs/images/week-07-be.png)

## 실행

```bash
cd 과제/미션/movie
JWT_SECRET=32자-이상의-아무-문자열 ./gradlew bootRun   # http://localhost:8080
./gradlew test
```
