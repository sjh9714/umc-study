USE umc_week02;
SET @book_id = 1;
SET @user_id = 1;

SELECT b.title, t.name AS tag_name, bl.user_id IS NOT NULL AS is_liked
FROM book b
LEFT JOIN book_tag bt ON b.book_id = bt.book_id
LEFT JOIN tag t ON bt.tag_id = t.tag_id
LEFT JOIN book_like bl ON b.book_id = bl.book_id AND bl.user_id = @user_id
WHERE b.book_id = @book_id
ORDER BY t.tag_id ASC;
