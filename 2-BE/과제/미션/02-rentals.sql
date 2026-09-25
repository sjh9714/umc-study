USE umc_week02;
SET @user_id = 1;

SELECT b.title, r.rented_at, r.due_at
FROM rental r
JOIN book b ON r.book_id = b.book_id
WHERE r.user_id = @user_id AND r.returned_at IS NULL
ORDER BY r.due_at ASC, r.rental_id ASC;
