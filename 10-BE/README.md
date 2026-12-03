# 10주차 BE

배포를 위해 설정을 로컬과 운영으로 나눴습니다. AWS 비용 때문에 EC2와 RDS는 만들지 않았고, 운영 프로필 JAR을 로컬에서 실행해 확인했습니다.

- `application.yml`에는 공통 설정만 두고 `application-local.yml`과 `application-prod.yml`로 나눴습니다. 프로필을 지정하지 않으면 `local`로 실행됩니다.
- 운영 설정은 DB 주소, 계정, 비밀번호, JWT 키, 허용할 프론트 주소를 모두 환경 변수로 받습니다. 이름만 적은 `.env.production.example`을 두고 `.env.production`과 `*.pem`은 Git에서 제외했습니다.
- CORS 허용 목록을 `FRONTEND_ORIGINS`로 받게 바꾸고, 목록에 없는 주소를 막는지 확인하는 테스트를 추가했습니다.
- 로컬 MySQL에 운영용 DB와 권한을 줄인 계정을 따로 만들고 JAR을 `prod` 프로필로 실행해 가입, 로그인, 평점, 즐겨찾기 흐름을 점검했습니다.

![운영 프로필 서버 점검 결과](../docs/images/week-10-be.png)

## 실행

```bash
cd 과제/미션/movie
JWT_SECRET=32자-이상의-아무-문자열 ./gradlew bootRun   # local 프로필
./gradlew build   # 테스트 후 build/libs에 실행용 JAR 생성

# 운영 프로필 (.env.production.example의 값을 환경 변수로 지정)
SPRING_PROFILES_ACTIVE=prod java -jar build/libs/movie-0.0.1-SNAPSHOT.jar
```
