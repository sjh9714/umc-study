USE umc_week02_reward;

SELECT s.name AS store_name, m.description, m.minimum_amount, m.reward_points
FROM mission m
JOIN store s ON m.store_id = s.id
JOIN region r ON s.region_id = r.id
WHERE r.name = '부천'
ORDER BY m.reward_points DESC, m.id ASC
LIMIT 3;
