# 3주차 BE

Spring Boot와 JDBC로 도서 대여 API를 만들었습니다.

- `GET /books`, `POST /books`, `GET /books/category/{categoryId}`, `POST /rentals`, `PATCH /rentals/{rentalId}/return`
- Repository는 `JdbcTemplate`으로 SQL을 직접 씁니다. 대여할 때 반납 기한을 SQL에서 7일 뒤로 계산해 저장합니다.
- 스키마와 시드 데이터는 `sql/`에, 요청 모음은 `postman/`에 있습니다.

![대여](과제/미션/study/screenshots/rental.png)

## 실행

MySQL 8을 `127.0.0.1:3307`에 띄우고 `sql/schema.sql`, `sql/seed.sql`을 실행합니다.

```bash
cd 과제/미션/study
./gradlew bootRun   # http://127.0.0.1:8083
./gradlew test
```
