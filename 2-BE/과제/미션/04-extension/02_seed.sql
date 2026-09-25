USE umc_week02_reward;

INSERT INTO region (name) VALUES ('부천'), ('서울');
INSERT INTO store (region_id, name, address)
VALUES (1, '소사 밥집', '부천시 소사동'), (1, '역곡 분식', '부천시 역곡동'), (2, '서울 식당', '서울시 마포구');
INSERT INTO mission (store_id, description, minimum_amount, reward_points, ends_at)
VALUES
  (1, '점심 메뉴 주문하기', 10000, 500, '2026-10-31 23:59:59'),
  (2, '친구와 함께 식사하기', 20000, 1000, '2026-10-31 23:59:59'),
  (1, '저녁 메뉴 주문하기', 15000, 700, '2026-10-31 23:59:59'),
  (3, '추천 메뉴 주문하기', 30000, 1500, '2026-10-31 23:59:59');
