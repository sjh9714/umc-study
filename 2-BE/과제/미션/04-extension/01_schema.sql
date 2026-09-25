CREATE DATABASE IF NOT EXISTS umc_week02_reward CHARACTER SET utf8mb4;
USE umc_week02_reward;

CREATE TABLE `region` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`id`)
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
