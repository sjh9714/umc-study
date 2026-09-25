USE umc_week02;

-- 1-1
SELECT book_id, title, description
FROM book
WHERE is_available = TRUE
ORDER BY book_id DESC;

-- 1-2
SELECT b.book_id, b.title, c.name AS category_name
FROM book b
JOIN category c ON b.category_id = c.category_id
WHERE c.name = '문학' AND b.is_available = TRUE
ORDER BY b.book_id DESC
LIMIT 10;

-- 1-3
SELECT b.title, t.name AS tag_name, bl.user_id IS NOT NULL AS is_liked
FROM book b
LEFT JOIN book_tag bt ON b.book_id = bt.book_id
LEFT JOIN tag t ON bt.tag_id = t.tag_id
LEFT JOIN book_like bl ON b.book_id = bl.book_id AND bl.user_id = 1
WHERE b.book_id = 1
ORDER BY t.tag_id;

-- 1-4: 첫 페이지
SELECT book_id, title, description
FROM book
ORDER BY book_id DESC
LIMIT 10 OFFSET 0;

-- 1-4: 두 번째 페이지. 공통 데이터가 세 권이므로 결과는 0건이다.
SELECT book_id, title, description
FROM book
ORDER BY book_id DESC
LIMIT 10 OFFSET 10;
