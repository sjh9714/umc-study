-- IA와 와이어프레임을 분석해 리워드 서비스 ERD 설계
-- ERDCloud: https://www.erdcloud.com/d/v5L5auvWEgiai3yvt
-- 체크리스트: snake_case, 모든 PK는 id(BIGINT·AUTO_INCREMENT), 필수값·선택값의 NULL 구분
-- 모든 테이블은 독립된 id를 사용하고 FK를 PK에 넣지 않아 비식별 관계로 연결
-- 화면에서 저장할 정보를 찾고, 테이블·컬럼 → 제약조건 → 관계 순서로 설계했다.
-- PK 이름은 본문의 테이블명+id와 체크리스트의 id가 달라, 체크리스트에 맞춰 id로 통일했다.
-- 지도·검색, 포인트 관리·알림, 점주 관리 화면은 원문에서 제외할 수 있어 설계하지 않았다.

-- 필수 요구사항 2: 홈 화면의 지역·가게·음식 카테고리
CREATE TABLE `region` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`id`)
);

CREATE TABLE `food_category` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`)
);

-- 필수 요구사항 1: 로그인·회원가입 정보와 소셜 로그인 정보
-- 가입 정보와 반복되는 소셜 계정·약관 동의·음식 선호를 각각 나눠 저장한다.
CREATE TABLE `member` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  `nickname` VARCHAR(50) NULL,
  `gender` VARCHAR(20) NULL, -- 화면에 '선택 안함'이 있으므로 NULL 허용
  `birth_date` DATE NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `address_detail` VARCHAR(255) NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME NULL, -- 수정 전에는 값이 없다.
  `deleted_at` DATETIME NULL, -- Soft Delete: 탈퇴 전에는 NULL, 탈퇴하면 시각 기록
  PRIMARY KEY (`id`)
);

CREATE TABLE `social_account` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `member_id` BIGINT NOT NULL,
  `provider` VARCHAR(20) NOT NULL, -- kakao·naver·apple·google
  `provider_user_id` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_social_account_member_id` FOREIGN KEY (`member_id`) REFERENCES `member` (`id`)
);

CREATE TABLE `member_agreement` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `member_id` BIGINT NOT NULL,
  `agreement_code` VARCHAR(50) NOT NULL,
  `is_agreed` BOOLEAN NOT NULL,
  `agreed_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_member_agreement_member_id` FOREIGN KEY (`member_id`) REFERENCES `member` (`id`)
);

-- 한 회원이 여러 음식을, 한 음식이 여러 회원의 선호가 될 수 있어 중간 테이블을 둔다.
CREATE TABLE `member_food_preference` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `member_id` BIGINT NOT NULL,
  `food_category_id` BIGINT NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_member_food_preference_member_id` FOREIGN KEY (`member_id`) REFERENCES `member` (`id`),
  CONSTRAINT `fk_member_food_preference_food_category_id` FOREIGN KEY (`food_category_id`) REFERENCES `food_category` (`id`)
);

CREATE TABLE `store` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `region_id` BIGINT NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `phone_number` VARCHAR(20) NULL,
  `opening_hours` VARCHAR(255) NULL,
  `image_url` VARCHAR(2048) NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_store_region_id` FOREIGN KEY (`region_id`) REFERENCES `region` (`id`)
);

-- 가게의 음식 종류를 하나로 제한하는 조건이 없어 중간 테이블로 여러 종류를 연결한다.
CREATE TABLE `store_food_category` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `store_id` BIGINT NOT NULL,
  `food_category_id` BIGINT NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_store_food_category_store_id` FOREIGN KEY (`store_id`) REFERENCES `store` (`id`),
  CONSTRAINT `fk_store_food_category_food_category_id` FOREIGN KEY (`food_category_id`) REFERENCES `food_category` (`id`)
);

-- 필수 요구사항 3: 미션 목록의 조건·보상·기한과 회원별 수행 내역
CREATE TABLE `mission` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `store_id` BIGINT NOT NULL,
  `description` TEXT NOT NULL,
  `minimum_amount` INT NOT NULL,
  `reward_points` INT NOT NULL,
  `ends_at` DATETIME NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_mission_store_id` FOREIGN KEY (`store_id`) REFERENCES `store` (`id`)
);

-- 체크리스트: 회원–미션의 N:M 관계를 중간 테이블로 연결
-- 미션 자체의 조건과 회원별 진행 상태가 다르므로 수행 내역을 별도 테이블로 나눴다.
-- 한 행은 도전 한 건이다. 재도전 제한이 명시되지 않아 회원·미션 조합에 UNIQUE를 두지 않았다.
CREATE TABLE `member_mission` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `member_id` BIGINT NOT NULL,
  `mission_id` BIGINT NOT NULL,
  `status` VARCHAR(20) NOT NULL,
  `confirmation_code` VARCHAR(32) NULL, -- 사장님 확인 번호
  `accepted_at` DATETIME NOT NULL,
  `completed_at` DATETIME NULL, -- 진행 중에는 NULL, 완료하면 시각 기록
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_member_mission_member_id` FOREIGN KEY (`member_id`) REFERENCES `member` (`id`),
  CONSTRAINT `fk_member_mission_mission_id` FOREIGN KEY (`mission_id`) REFERENCES `mission` (`id`)
);

-- 와이어프레임: 리뷰 내용·별점·사진
-- 리뷰를 수행 내역과 연결하면 작성 회원과 방문 가게를 찾을 수 있다.
CREATE TABLE `review` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `member_mission_id` BIGINT NOT NULL,
  `rating` TINYINT NOT NULL, -- 화면에서 입력받는 별점 1–5
  `content` TEXT NOT NULL,
  `created_at` DATETIME NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_review_member_mission_id` FOREIGN KEY (`member_mission_id`) REFERENCES `member_mission` (`id`)
);

-- 사진이 여러 장일 수 있어 분리했다. 화면은 최대 3장을 받으며 사진 주소·순서를 저장한다.
CREATE TABLE `review_image` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `review_id` BIGINT NOT NULL,
  `image_url` VARCHAR(2048) NOT NULL,
  `sort_order` TINYINT NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_review_image_review_id` FOREIGN KEY (`review_id`) REFERENCES `review` (`id`)
);

-- 화면 대조: 회원의 소셜 계정·약관·음식 선호, 지역별 가게·미션, 진행 중·완료 내역을 조회할 수 있다.
-- member_mission → mission → store → region으로 지역별 완료 건수를 세어 10개 완료 조건을 확인한다.
-- 10개 완료 시 1,000포인트를 주는 조건의 지급 주기는 명시되지 않아 평생 한 번 같은 제한은 두지 않았다.
-- 리뷰와 사진은 수행 내역에 연결되므로 어느 회원이 어느 가게에 남긴 리뷰인지 확인할 수 있다.
