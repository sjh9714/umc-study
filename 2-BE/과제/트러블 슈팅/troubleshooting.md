# ⚡ 이슈 No.1

**이슈**

사용자 1의 미반납 기록이 있는데 `returned_at = NULL`로 조회하면 결과가 0건이었다. SQL 문법 오류는 발생하지 않았다.

```sql
SELECT rental_id, book_id, returned_at
FROM rental
WHERE user_id = 1 AND returned_at = NULL;
```

**문제**

NULL은 일반적인 값이 아니라 값이 없음을 뜻한다. `= NULL` 비교는 참이 되지 않아 WHERE 조건을 통과하지 못했다.

**해결**

`= NULL`을 `IS NULL`로 바꿨다. 실행 결과 `rental_id = 1`, `book_id = 2`, `returned_at = NULL`인 미반납 기록 1건이 나왔다.

```sql
SELECT rental_id, book_id, returned_at
FROM rental
WHERE user_id = 1 AND returned_at IS NULL;
```

**참고레퍼런스**

- [MySQL — Working with NULL Values](https://dev.mysql.com/doc/refman/8.0/en/working-with-null.html)
