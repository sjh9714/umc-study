# 9주차 BE

API를 Swagger로 문서화하고 평점 기능에 테스트를 더했습니다.

- springdoc-openapi로 API 15개에 설명과 실패 응답 예시를 적었습니다. 토큰이 필요한 11개에만 자물쇠가 붙습니다.
- 평점 서비스 단위 테스트는 Repository를 Mock으로 바꾸고, 예외가 나는지와 저장을 호출하지 않았는지까지 확인합니다.
- `POST /ratings` 통합 테스트는 응답과 함께 DB에 남은 행 수를 확인합니다.
- 테스트는 MySQL 대신 H2 메모리 DB에서 돕니다. 운영과 같은 DDL로 테이블을 만들고 `ddl-auto: validate`로 엔티티 매핑을 확인합니다.

![Swagger UI](../docs/images/week-09-be.png)

## 실행

```bash
cd 과제/미션/movie
JWT_SECRET=32자-이상의-아무-문자열 ./gradlew bootRun   # http://localhost:8080/swagger-ui.html
./gradlew test   # MySQL 없이 실행
```
