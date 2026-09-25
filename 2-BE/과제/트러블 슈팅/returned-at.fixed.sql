USE umc_week02;
SELECT rental_id, book_id, returned_at
FROM rental
WHERE user_id = 1 AND returned_at IS NULL;
