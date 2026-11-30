# 4주차 BE

3주차 도서 API를 JPA와 DTO로 다시 만들었습니다.

- `Book`, `Category` 엔티티와 Spring Data JPA Repository를 씁니다. 스키마는 3주차 DB를 그대로 쓰고 `ddl-auto: validate`로 매핑만 확인합니다.
- `GET /books`, `POST /books`. 요청과 응답은 DTO로 나누고 입력값은 Bean Validation으로 검사합니다.
- 응답에 카테고리 이름을 함께 넣고, 선택 미션으로 제목 검색을 붙였습니다.
- 통합 테스트는 별도 DB `umc_week04_test`를 씁니다.

![도서 등록](과제/미션/study/screenshots/post-book.png)

## 실행

```bash
cd 과제/미션/study
./gradlew bootRun   # http://127.0.0.1:8084
./gradlew test
```
