-- Database snapshot: PROJ_9199689c_snap_20260603_065242_454
-- Created at: 2026-06-03 07:10:31.317904
-- Include structure: True
-- Include data: True

SET FOREIGN_KEY_CHECKS = 0;

-- Table structure for `_prisma_migrations`
DROP TABLE IF EXISTS `_prisma_migrations`;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `_prisma_migrations`
INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('6455e9bc-46b6-4079-b1dc-d0fbfe15b4ca', 'ca464afd952e9a5aeb5f1ad3be671028d702269bda4e80caebba2fe6f6b5b798', '2026-06-03 02:32:31', 'agent_update_1780453949', '', NULL, '2026-06-03 02:32:31', 0),
('cc998d5b-0ed2-4554-9d8d-a900dd92ae7f', '6fa400b46798dcba6d5c089d55989e28800d607448a2838e6f1dc548031e90e5', '2026-06-02 10:07:50', '20260602100748_init', NULL, NULL, '2026-06-02 10:07:50', 1);

-- Table structure for `account_user`
DROP TABLE IF EXISTS `account_user`;
CREATE TABLE `account_user` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `account` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('STAFF','ADMIN') COLLATE utf8mb4_unicode_ci NOT NULL,
  `displayName` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `account_user_account_key` (`account`),
  UNIQUE KEY `account_user_email_key` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `account_user`
INSERT INTO `account_user` (`id`, `account`, `password`, `email`, `role`, `displayName`, `phone`, `isActive`, `createdAt`, `updatedAt`) VALUES
('2ae67f6b-044d-4b66-b9ba-bb48457b9bc0', 'sarah.smith', 'c1b8b58c3e7ac442b525e87709d5c1aef49a5d5acb70551be645887a978e238a', 'sarah.smith@potato.co.uk', 'STAFF', 'Sarah Smith', '07700900222', 1, '2026-05-18 10:10:37', '2026-05-31 10:10:37'),
('7c2d26f5-9ad0-4aa6-b2be-3376231f8563', 'john.doe', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'john.doe@potato.co.uk', 'STAFF', 'John Doe', '07700900111', 1, '2026-05-08 10:10:37', '2026-05-28 10:10:37'),
('8ef277ad-1723-4981-9e25-bf2a00237a67', 'michael.jones', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'michael.jones@potato.co.uk', 'STAFF', 'Michael Jones', '07700900333', 1, '2026-05-28 10:10:37', '2026-06-01 10:10:37'),
('c3a79898-52c4-487b-97d8-ebc5660cccae', 'david.wilson', '008c70392e3abfbd0fa47bbc2ed96aa99bd49e159727fcba0f2e6abeb3a9d601', 'david.wilson@potato.co.uk', 'ADMIN', 'David Wilson', '07700900555', 1, '2026-04-03 10:10:37', '2026-05-23 10:10:37'),
('ebf83813-4360-44d7-b639-747c1917dc44', 'emily.brown', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'emily.brown@potato.co.uk', 'STAFF', 'Emily Brown', '07700900444', 1, '2026-04-23 10:10:37', '2026-05-13 10:10:37');

-- Table structure for `customer`
DROP TABLE IF EXISTS `customer`;
CREATE TABLE `customer` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `dietaryNotesText` text COLLATE utf8mb4_unicode_ci,
  `dietaryTags` json DEFAULT NULL,
  `paymentPreference` enum('CASH','CREDIT_CARD','ZELLE') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `loyaltyPoints` int NOT NULL DEFAULT '0',
  `visitCount` int NOT NULL DEFAULT '0',
  `lastVisitAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `customer_phone_key` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `customer`
INSERT INTO `customer` (`id`, `name`, `phone`, `email`, `dietaryNotesText`, `dietaryTags`, `paymentPreference`, `loyaltyPoints`, `visitCount`, `lastVisitAt`, `createdAt`, `updatedAt`) VALUES
('43defe1f-42e7-4da6-bd03-f4b76f6372c9', 'Harry Wilson', '07700900005', 'hwilson_foodie@example.co.uk', 'Has a mild gluten intolerance, so ensures that all toppings and sauces are completely gluten-free. Asks staff to check labels.', '["GLUTEN_FREE"]', 'CASH', 300, 22, '2026-05-23 10:10:37', '2026-05-13 10:10:37', '2026-05-25 10:10:37'),
('501e614b-b524-4b6c-9162-b8ed13fb88ba', 'Grace Robinson', '07700900012', 'g.robinson@example.co.uk', 'Customer has a strict Halal diet. Only consumes vegetarian toppings from our menu to ensure dietary compliance. Loves the coleslaw.', '["HALAL_COMPLIANT", "VEGETARIAN"]', 'ZELLE', 110, 8, '2026-04-03 10:10:37', '2026-03-04 10:10:37', '2026-04-13 10:10:37'),
('5dfbbbd4-2cb8-4e35-bb78-44ecd130857d', 'Amelia Davies', '07700900002', 'amelia.d@example.co.uk', 'Strictly follows a dairy-free diet. Always asks for olive oil instead of butter on her jacket potato. Sometimes adds extra beans.', '["DAIRY_FREE", "VEGAN_OPTIONS"]', 'CASH', 45, 3, '2026-05-29 10:10:37', '2026-05-28 10:10:37', '2026-05-31 10:10:37'),
('6881c530-8c1d-4942-8629-42085b7783db', 'Isla Brown', '07700900004', 'isla.brown.91@example.co.uk', 'Always requests extra butter and extra cheese. Not worried about calories, just wants maximum flavour on the jacket potato.', '["EXTRA_BUTTER", "EXTRA_CHEESE"]', 'CASH', 80, 4, '2026-05-27 10:10:37', '2026-05-18 10:10:37', '2026-05-28 10:10:37'),
('776012c8-ec06-4bc7-825d-951426ed49b2', 'Oliver Smith', '07700900001', 'oliver.smith@example.co.uk', 'The customer is severely allergic to peanuts and prefers their jacket potatoes plain without extra seasoning or salt. A regular visitor on weekends.', '["NUT_FREE", "NO_SALT"]', 'CASH', 120, 6, '2026-05-31 10:10:37', '2026-05-30 10:10:37', '2026-06-01 10:10:37'),
('8f3e2b77-6b0c-40ad-a0a4-49ba8101a086', 'Sophia Wright', '07700900010', 'sophia.w@example.co.uk', 'Has a sweet tooth but loves a savoury jacket potato first. Always asks for minimal salt and a side salad if available.', '["LOW_SALT", "HEALTH_CONSCIOUS"]', 'ZELLE', 0, 0, '2026-04-18 10:10:37', '2026-04-03 10:10:37', '2026-04-23 10:10:37'),
('98d612f0-6e27-4943-acc3-f49f7c418b91', 'Oscar Johnson', '07700900009', 'oscar.j.marketing@example.co.uk', 'Prefers a high-protein meal after the gym. Usually orders chicken and cottage cheese on his potato. A very loyal returning customer.', '["HIGH_PROTEIN", "GYM_GOER"]', 'CREDIT_CARD', 400, 30, '2026-04-23 10:10:37', '2026-04-13 10:10:37', '2026-04-28 10:10:37'),
('b3e5dc56-d9cb-45e7-860e-bb21487e77ec', 'Ava Evans', '07700900006', 'ava.evans.design@example.co.uk', 'Prefers plant-based options only. No butter, no cheese, loves the vegan chilli and guacamole on her jacket potato.', '["VEGAN", "PLANT_BASED"]', 'CREDIT_CARD', 15, 1, '2026-05-19 10:10:37', '2026-05-08 10:10:37', '2026-05-21 10:10:37'),
('b6bc5135-17b7-42da-8553-431e40f4816b', 'Noah Thomas', '07700900007', 'nthomas.office@example.co.uk', 'Loves spicy food. Always asks for extra jalapeños and hot sauce on his potato. Usually orders during the weekday lunch rush.', '["SPICY_LOVER"]', 'CREDIT_CARD', 95, 5, '2026-05-13 10:10:37', '2026-05-05 10:10:37', '2026-05-18 10:10:37'),
('c7c3166d-166a-4dd1-8c68-c1e59babe656', 'Mia Roberts', '07700900008', 'mia.roberts@example.co.uk', 'Avoids all forms of garlic and onion due to an intolerance. Requires the staff to be careful about cross-contamination with sauces.', '["ALLIUM_FREE"]', 'CREDIT_CARD', 60, 2, '2026-05-08 10:10:37', '2026-04-18 10:10:37', '2026-05-13 10:10:37'),
('e1ddf713-bf5e-4010-b9f5-836a39ccd40b', 'William Walker', '07700900011', 'wwalker1980@example.co.uk', 'Absolutely loves traditional British toppings. Baked beans and cheddar cheese is the only combination he ever orders. Very polite gentleman.', '["TRADITIONAL", "BEANS_AND_CHEESE"]', 'ZELLE', 50, 4, '2026-04-13 10:10:37', '2026-03-24 10:10:37', '2026-04-18 10:10:37'),
('f1ebd43f-1a7b-45ad-879b-f484bbef5440', 'George Taylor', '07700900003', 'gtaylor_88@example.co.uk', 'Prefers very clean ingredients with no processed meats. Usually goes for tuna or plain cheese. Often brings his family along for lunch.', '["CLEAN_INGREDIENTS_ONLY", "PESCATARIAN"]', 'CASH', 210, 15, '2026-05-28 10:10:37', '2026-05-27 10:10:37', '2026-05-30 10:10:37');

-- Table structure for `location_context`
DROP TABLE IF EXISTS `location_context`;
CREATE TABLE `location_context` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gpsLat` decimal(9,6) DEFAULT NULL,
  `gpsLong` decimal(9,6) DEFAULT NULL,
  `tempF` decimal(5,2) DEFAULT NULL,
  `weatherCondition` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `capturedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `location_context_orderId_capturedAt_idx` (`orderId`,`capturedAt`),
  CONSTRAINT `location_context_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `sale_order` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `location_context`
INSERT INTO `location_context` (`id`, `orderId`, `gpsLat`, `gpsLong`, `tempF`, `weatherCondition`, `capturedAt`) VALUES
('b09510af-bae1-4197-8eac-bec7048a5e97', 'e66b3ad3-beca-4cfe-a31b-1c0755d74689', '34.052235', '-118.243683', '72.00', 'Clear', '2026-06-03 07:06:04');

-- Table structure for `loyalty_ledger`
DROP TABLE IF EXISTS `loyalty_ledger`;
CREATE TABLE `loyalty_ledger` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `changePoints` int NOT NULL,
  `balanceAfter` int NOT NULL,
  `reasonCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `reasonDetail` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `loyalty_ledger_customerId_createdAt_idx` (`customerId`,`createdAt`),
  KEY `loyalty_ledger_orderId_idx` (`orderId`),
  CONSTRAINT `loyalty_ledger_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `loyalty_ledger_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `sale_order` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `loyalty_ledger`
INSERT INTO `loyalty_ledger` (`id`, `customerId`, `orderId`, `changePoints`, `balanceAfter`, `reasonCode`, `reasonDetail`, `createdAt`) VALUES
('0dc8cbb8-50a2-4f54-a618-8b48c0fb0f60', '501e614b-b524-4b6c-9162-b8ed13fb88ba', 'f940d7da-0d52-4d02-9f45-e93ba20e1cdc', 9, 110, 'ORDER_EARN', 'Points earned from completed order.', '2026-04-04 10:10:37'),
('0e25955b-bfe0-4dcb-b1fb-33cfaf386dde', '776012c8-ec06-4bc7-825d-951426ed49b2', '4e23f89c-ae50-45e8-8f8e-35e917e84136', 8, 112, 'ORDER_EARN', 'Points earned from completed order.', '2026-05-19 10:10:37'),
('0e802f13-90fe-4c7e-b6db-e78e1dfdbbd2', 'b3e5dc56-d9cb-45e7-860e-bb21487e77ec', NULL, 15, 15, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2026-02-02 10:10:37'),
('28365f93-ceb2-477d-8854-3045bbd2c93c', 'e1ddf713-bf5e-4010-b9f5-836a39ccd40b', NULL, 50, 50, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2025-12-04 10:10:37'),
('2b8869f9-96be-4c77-bdbe-b3558388bc3e', 'b6bc5135-17b7-42da-8553-431e40f4816b', '5f776219-98a7-4520-b671-27055f1f1b75', 11, 95, 'ORDER_EARN', 'Points earned from completed order.', '2026-05-14 10:10:37'),
('33d0c7ac-0bd4-4507-87ea-ed89021d597b', 'b6bc5135-17b7-42da-8553-431e40f4816b', NULL, 84, 84, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2026-01-03 10:10:37'),
('3594215a-3731-4d98-8036-df3503a175da', '6881c530-8c1d-4942-8629-42085b7783db', NULL, -10, 70, 'EXPIRED', 'Points expired due to inactivity.', '2026-05-28 10:10:37'),
('4abbb817-9b5a-4867-8fab-12d2718428ae', 'f1ebd43f-1a7b-45ad-879b-f484bbef5440', NULL, 210, 210, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2026-04-13 10:10:37'),
('4c658b79-4d33-4b9f-a730-faab4002b527', '501e614b-b524-4b6c-9162-b8ed13fb88ba', '124368da-69e2-40b2-9912-65a298294023', 9, 101, 'ORDER_EARN', 'Points earned from completed order.', '2026-03-15 10:10:37'),
('54cdfc9a-9b55-4907-9a47-9e12b8b12b83', '8f3e2b77-6b0c-40ad-a0a4-49ba8101a086', '62f7291d-0b1a-4c9a-98f8-bab24f052ad4', 8, 8, 'ORDER_EARN', 'Points earned from completed order.', '2026-04-29 10:10:37'),
('588d6b32-65f5-455b-abc9-46d85900aedf', '98d612f0-6e27-4943-acc3-f49f7c418b91', 'f19a1b58-0307-42c7-8841-c83fb05dccbd', -100, 400, 'ORDER_REDEEM', 'Points redeemed for reward discount.', '2026-04-19 10:10:37'),
('5d5847fa-d951-44e1-9973-b2e55c3d71c8', '98d612f0-6e27-4943-acc3-f49f7c418b91', 'f19a1b58-0307-42c7-8841-c83fb05dccbd', 2, 402, 'ORDER_EARN', 'Points earned from completed order.', '2026-04-19 10:10:37'),
('74c6232b-6634-4e10-9863-0a6ca23cae7f', '776012c8-ec06-4bc7-825d-951426ed49b2', NULL, 104, 104, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2026-05-03 10:10:37'),
('7c7e2949-d323-449b-9e49-fa6ecee10dc5', '776012c8-ec06-4bc7-825d-951426ed49b2', 'e291af7c-3064-491d-86d6-51b8957f682d', 8, 120, 'ORDER_EARN', 'Points earned from completed order.', '2026-05-31 10:10:37'),
('8174e9f4-af9c-451f-8947-1a907e7baad3', '501e614b-b524-4b6c-9162-b8ed13fb88ba', NULL, 92, 92, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2025-08-06 10:10:37'),
('85734908-0cf5-426a-a9e2-2b3e79ac463c', '43defe1f-42e7-4da6-bd03-f4b76f6372c9', 'c3f4e9df-7776-4b3c-bfc3-8d41e157696d', 8, 300, 'ORDER_EARN', 'Points earned from completed order.', '2026-05-24 10:10:37'),
('90a23e9f-fe19-4fb5-b7ed-4ad53539ad8e', '5dfbbbd4-2cb8-4e35-bb78-44ecd130857d', 'cf57fe18-b584-4ce0-a14e-50086485c022', 7, 45, 'ORDER_EARN', 'Points earned from completed order.', '2026-05-30 10:10:37'),
('b6ddea47-aa30-4aa7-a74f-9bfc9477b7b5', '98d612f0-6e27-4943-acc3-f49f7c418b91', NULL, 500, 500, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2025-09-25 10:10:37'),
('b860afd1-02d5-4f78-8f4e-3cf525bed6b5', '43defe1f-42e7-4da6-bd03-f4b76f6372c9', NULL, 292, 292, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2026-02-22 10:10:37'),
('b99fa40c-f50b-4771-94b9-092920ae4e6b', '6881c530-8c1d-4942-8629-42085b7783db', NULL, 80, 80, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2026-04-03 10:10:37'),
('c6a1bade-2139-4fb6-86d6-cbf8ce92072d', 'c7c3166d-166a-4dd1-8c68-c1e59babe656', NULL, 60, 60, 'SIGNUP_BONUS', 'Welcome bonus for new registration.', '2025-11-14 10:10:37'),
('c7f27e8d-d9ac-4bcc-afd2-51fae1cb09a3', 'c7c3166d-166a-4dd1-8c68-c1e59babe656', NULL, -5, 55, 'EXPIRED', 'Points expired due to inactivity.', '2026-05-18 10:10:37'),
('d691affb-9cf2-46f5-a203-e3f29e292ae8', '5dfbbbd4-2cb8-4e35-bb78-44ecd130857d', NULL, 38, 38, 'MANUAL_ADD', 'Customer service gesture of goodwill.', '2026-05-13 10:10:37'),
('f61c0b2b-5e31-46a4-9ebb-8c35b233a7cb', 'b3e5dc56-d9cb-45e7-860e-bb21487e77ec', NULL, 5, 20, 'COMPENSATION', 'Apology for a delayed order.', '2026-05-23 10:10:37');

-- Table structure for `loyalty_programme`
DROP TABLE IF EXISTS `loyalty_programme`;
CREATE TABLE `loyalty_programme` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Default Programme',
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `pointsPerCompletedOrder` int NOT NULL DEFAULT '1',
  `rewardPointsCost` int NOT NULL DEFAULT '10',
  `rewardDescription` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `rewardMeta` json DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `loyalty_programme`
INSERT INTO `loyalty_programme` (`id`, `name`, `isActive`, `pointsPerCompletedOrder`, `rewardPointsCost`, `rewardDescription`, `rewardMeta`, `createdAt`, `updatedAt`) VALUES
('68cc65bc-264d-4ccc-9a5d-3a156118acfb', 'Early Bird Special (Archived)', 0, 1, 5, 'Our launch special! 5 points earned you a free drink. This programme is no longer active but history remains.', '{"type": "FREE_DRINK", "maxFreeItems": 1, "applicableCategory": "BEVERAGE"}', '2026-02-02 10:10:37', '2026-03-04 10:10:37'),
('810da1b6-c72d-4f1e-9f60-8898605a412b', 'Spud Enthusiast Tier', 1, 2, 20, 'Get 2 points for every order! Redeem 20 points for a free premium topping or extra cheese portion on any jacket potato.', '{"type": "FREE_PREMIUM_TOPPING", "maxFreeItems": 1, "applicableCategory": "TOPPING"}', '2026-05-13 10:10:37', '2026-05-28 10:10:37'),
('8fb80a98-2637-4c5d-92a4-d0ee32a225b1', 'Ultimate Jacket Boss', 1, 3, 50, 'Boss level: Earn 3 points per order. Swap 50 points for a completely free basic jacket potato with butter and one topping.', '{"type": "FREE_MEAL_DEAL", "maxFreeItems": 1, "applicableCategory": "BASE"}', '2026-04-03 10:10:37', '2026-04-23 10:10:37'),
('b081db86-4352-4ae7-bef1-3e084156e41d', 'Starter Potato Fan', 1, 1, 10, 'Earn 1 point per completed order. Collect 10 points to get a free standard topping on your next jacket potato purchase.', '{"type": "FREE_STANDARD_TOPPING", "maxFreeItems": 1, "applicableCategory": "TOPPING"}', '2026-04-18 10:10:37', '2026-05-18 10:10:37');

-- Table structure for `menu_item`
DROP TABLE IF EXISTS `menu_item`;
CREATE TABLE `menu_item` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` enum('BASE','TOPPING') COLLATE utf8mb4_unicode_ci NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `stockState` enum('IN_STOCK','OUT_OF_STOCK') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'IN_STOCK',
  `isPremiumReward` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `menu_item_name_key` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `menu_item`
INSERT INTO `menu_item` (`id`, `name`, `category`, `price`, `stockState`, `isPremiumReward`, `createdAt`, `updatedAt`) VALUES
('0ddc0b79-a1c9-4af1-a7ba-490c882f98b4', 'Mini Potato Bites', 'BASE', '4.50', 'OUT_OF_STOCK', 0, '2026-05-23 10:10:37', '2026-05-31 10:10:37'),
('23a7b0c8-69d5-40cc-a518-0f9b766684fa', 'Large Baked Potato', 'BASE', '7.99', 'IN_STOCK', 0, '2026-05-08 10:10:37', '2026-05-28 10:10:37'),
('3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'Cheddar Cheese', 'TOPPING', '1.50', 'IN_STOCK', 0, '2026-04-23 10:10:37', '2026-05-08 10:10:37'),
('4699e6d0-09ee-4203-9e5e-0aa2b0941e51', 'Spicy Beef Chilli', 'TOPPING', '3.50', 'OUT_OF_STOCK', 1, '2026-05-13 10:10:37', '2026-05-28 10:10:37'),
('5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'Classic Jacket Potato', 'BASE', '5.99', 'IN_STOCK', 0, '2026-04-18 10:10:37', '2026-05-13 10:10:37'),
('696d1163-25d9-4490-b658-783f5b7dd1e1', 'Baked Beans', 'TOPPING', '1.20', 'IN_STOCK', 0, '2026-04-25 10:10:37', '2026-05-13 10:10:37'),
('83294a0f-4471-43ea-9703-70f2de85573b', 'Sour Cream & Chives', 'TOPPING', '1.00', 'OUT_OF_STOCK', 0, '2026-05-28 10:10:37', '2026-06-01 10:10:37'),
('ac2b8fa6-6175-4154-a1d5-a50939ec8192', 'Sweet Potato Base', 'BASE', '6.49', 'IN_STOCK', 0, '2026-04-28 10:10:37', '2026-05-18 10:10:37'),
('f66d3d5a-827c-429f-ae6f-ee69c6d217c4', 'Pulled Pork', 'TOPPING', '4.00', 'OUT_OF_STOCK', 1, '2026-05-18 10:10:37', '2026-05-30 10:10:37'),
('fc982aa0-e309-407e-8dd3-05696d5e0ccc', 'Tuna Mayo', 'TOPPING', '2.00', 'IN_STOCK', 0, '2026-05-03 10:10:37', '2026-05-23 10:10:37');

-- Table structure for `sale_order`
DROP TABLE IF EXISTS `sale_order`;
CREATE TABLE `sale_order` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderNumber` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('TODO','IN_PROGRESS','DONE','CANCELLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'TODO',
  `paymentMethod` enum('CASH','CREDIT_CARD','ZELLE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtotalPrice` decimal(10,2) NOT NULL,
  `rewardDiscountPrice` decimal(10,2) NOT NULL DEFAULT '0.00',
  `totalPrice` decimal(10,2) NOT NULL,
  `rewardApplied` tinyint(1) NOT NULL DEFAULT '0',
  `loyaltyPointsEarned` int NOT NULL DEFAULT '0',
  `loyaltyPointsRedeemed` int NOT NULL DEFAULT '0',
  `buildTitle` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerSnapshot` json DEFAULT NULL,
  `pricingSnapshot` json NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `completedAt` datetime(3) DEFAULT NULL,
  `cancelledAt` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `sale_order_orderNumber_key` (`orderNumber`),
  KEY `sale_order_createdById_fkey` (`createdById`),
  KEY `sale_order_customerId_fkey` (`customerId`),
  CONSTRAINT `sale_order_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `account_user` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `sale_order_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `sale_order`
INSERT INTO `sale_order` (`id`, `orderNumber`, `customerId`, `createdById`, `status`, `paymentMethod`, `subtotalPrice`, `rewardDiscountPrice`, `totalPrice`, `rewardApplied`, `loyaltyPointsEarned`, `loyaltyPointsRedeemed`, `buildTitle`, `customerSnapshot`, `pricingSnapshot`, `createdAt`, `updatedAt`, `completedAt`, `cancelledAt`) VALUES
('097b7145-16da-41b2-a101-a5924d9fadaa', 'ORD-202606-004', '6881c530-8c1d-4942-8629-42085b7783db', 'ebf83813-4360-44d7-b639-747c1917dc44', 'IN_PROGRESS', 'CREDIT_CARD', '10.50', '5.00', '5.50', 1, 5, 50, 'Ultimate Cheese Burst Potato', '{"name": "Isla Brown", "phone": "07700900004", "dietaryTags": ["EXTRA_CHEESE"], "dietaryNotesText": "Extra butter and cheese", "paymentPreference": "CASH", "loyaltyPointsBefore": 125}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_4", "name": "Extra Cheese", "unitPrice": 2}, {"id": "top_5", "name": "Bacon", "unitPrice": 2}], "totalPrice": 5.5, "subtotalPrice": 10.5, "rewardDiscountPrice": 5}', '2026-06-01 10:10:37', '2026-06-02 10:10:37', NULL, NULL),
('124368da-69e2-40b2-9912-65a298294023', 'ORD-202606-0019', '501e614b-b524-4b6c-9162-b8ed13fb88ba', 'ebf83813-4360-44d7-b639-747c1917dc44', 'DONE', 'CASH', '9.50', '0.00', '9.50', 0, 9, 0, 'Halal Veggie Combo', '{"name": "Grace Robinson", "phone": "07700900012", "dietaryTags": ["HALAL_COMPLIANT"], "dietaryNotesText": "Strict Halal diet", "paymentPreference": "ZELLE", "loyaltyPointsBefore": 110}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_6", "name": "Coleslaw", "unitPrice": 2}, {"id": "top_10", "name": "Plain Cheese", "unitPrice": 1}], "totalPrice": 9.5, "subtotalPrice": 9.5, "rewardDiscountPrice": 0}', '2026-03-14 10:10:37', '2026-03-15 10:10:37', '2026-03-15 10:10:37', NULL),
('4a42f0d5-ed83-4206-8f1b-297500c09f30', 'ORD-202606-006', 'b3e5dc56-d9cb-45e7-860e-bb21487e77ec', '7c2d26f5-9ad0-4aa6-b2be-3376231f8563', 'CANCELLED', 'CREDIT_CARD', '9.00', '0.00', '9.00', 0, 0, 0, 'Vegan Chilli Potato', '{"name": "Ava Evans", "phone": "07700900006", "dietaryTags": ["VEGAN"], "dietaryNotesText": "Plant-based only", "paymentPreference": "CREDIT_CARD", "loyaltyPointsBefore": 15}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_7", "name": "Vegan Chilli", "unitPrice": 2.5}], "totalPrice": 9, "subtotalPrice": 9, "rewardDiscountPrice": 0}', '2026-05-28 10:10:37', '2026-05-29 10:10:37', NULL, '2026-05-29 10:10:37'),
('4d405554-6248-4fcf-bd57-702516511349', 'ORD-202606-003', 'f1ebd43f-1a7b-45ad-879b-f484bbef5440', '8ef277ad-1723-4981-9e25-bf2a00237a67', 'TODO', 'CASH', '9.50', '0.00', '9.50', 0, 9, 0, 'Tuna Mayo Jacket Special', '{"name": "George Taylor", "phone": "07700900003", "dietaryTags": ["PESCATARIAN"], "dietaryNotesText": "Clean ingredients", "paymentPreference": "CASH", "loyaltyPointsBefore": 201}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_3", "name": "Tuna Mayo", "unitPrice": 3}], "totalPrice": 9.5, "subtotalPrice": 9.5, "rewardDiscountPrice": 0}', '2026-06-02 10:10:37', '2026-06-03 10:10:37', NULL, NULL),
('4e23f89c-ae50-45e8-8f8e-35e917e84136', 'ORD-202606-0013', '776012c8-ec06-4bc7-825d-951426ed49b2', '8ef277ad-1723-4981-9e25-bf2a00237a67', 'DONE', 'CREDIT_CARD', '8.90', '0.00', '8.90', 0, 8, 0, 'Weekend Plain Jacket', '{"name": "Oliver Smith", "phone": "07700900001", "dietaryTags": ["NUT_FREE"], "dietaryNotesText": "Allergic to peanuts", "paymentPreference": "CASH", "loyaltyPointsBefore": 120}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_1", "name": "Baked Beans", "unitPrice": 1.2}, {"id": "top_2", "name": "Cheddar Cheese", "unitPrice": 1.2}], "totalPrice": 8.9, "subtotalPrice": 8.9, "rewardDiscountPrice": 0}', '2026-05-18 10:10:37', '2026-05-19 10:10:37', '2026-05-19 10:10:37', NULL),
('5f776219-98a7-4520-b671-27055f1f1b75', 'ORD-202606-007', 'b6bc5135-17b7-42da-8553-431e40f4816b', '2ae67f6b-044d-4b66-b9ba-bb48457b9bc0', 'DONE', 'CREDIT_CARD', '11.00', '0.00', '11.00', 0, 11, 0, 'Spicy Jalapeno Chicken', '{"name": "Noah Thomas", "phone": "07700900007", "dietaryTags": ["SPICY_LOVER"], "dietaryNotesText": "Extra jalapenos", "paymentPreference": "CREDIT_CARD", "loyaltyPointsBefore": 84}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_8", "name": "Spicy Chicken", "unitPrice": 3.5}, {"id": "top_9", "name": "Jalapenos", "unitPrice": 1}], "totalPrice": 11, "subtotalPrice": 11, "rewardDiscountPrice": 0}', '2026-05-13 10:10:37', '2026-05-14 10:10:37', '2026-05-14 10:10:37', NULL),
('62f7291d-0b1a-4c9a-98f8-bab24f052ad4', 'ORD-202606-0010', '8f3e2b77-6b0c-40ad-a0a4-49ba8101a086', 'c3a79898-52c4-487b-97d8-ebc5660cccae', 'DONE', 'ZELLE', '8.00', '0.00', '8.00', 0, 8, 0, 'Low Salt Salad Potato', '{"name": "Sophia Wright", "phone": "07700900010", "dietaryTags": ["LOW_SALT"], "dietaryNotesText": "Minimal salt", "paymentPreference": "ZELLE", "loyaltyPointsBefore": 0}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_13", "name": "Side Salad", "unitPrice": 1.5}], "totalPrice": 8, "subtotalPrice": 8, "rewardDiscountPrice": 0}', '2026-04-28 10:10:37', '2026-04-29 10:10:37', '2026-04-29 10:10:37', NULL),
('8298b2d5-24f1-447e-b296-3669f044447c', 'ORD-202606-0018', 'e1ddf713-bf5e-4010-b9f5-836a39ccd40b', '8ef277ad-1723-4981-9e25-bf2a00237a67', 'IN_PROGRESS', 'ZELLE', '8.90', '0.00', '8.90', 0, 8, 0, 'Beans & Cheese Standard', '{"name": "William Walker", "phone": "07700900011", "dietaryTags": ["TRADITIONAL"], "dietaryNotesText": "Traditional toppings", "paymentPreference": "ZELLE", "loyaltyPointsBefore": 50}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_1", "name": "Baked Beans", "unitPrice": 1.2}, {"id": "top_2", "name": "Cheddar Cheese", "unitPrice": 1.2}], "totalPrice": 8.9, "subtotalPrice": 8.9, "rewardDiscountPrice": 0}', '2026-06-01 10:10:37', '2026-06-02 10:10:37', NULL, NULL),
('8841ccf2-e8fc-4579-863c-dfbac1eb5676', 'ORD-202606-008', 'c7c3166d-166a-4dd1-8c68-c1e59babe656', '8ef277ad-1723-4981-9e25-bf2a00237a67', 'TODO', 'CREDIT_CARD', '7.50', '0.00', '7.50', 0, 7, 0, 'Garlic-Free Plain Cheese', '{"name": "Mia Roberts", "phone": "07700900008", "dietaryTags": ["ALLIUM_FREE"], "dietaryNotesText": "No garlic/onion", "paymentPreference": "CREDIT_CARD", "loyaltyPointsBefore": 53}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_10", "name": "Plain Cheese", "unitPrice": 1}], "totalPrice": 7.5, "subtotalPrice": 7.5, "rewardDiscountPrice": 0}', '2026-05-31 10:10:37', '2026-06-01 10:10:37', NULL, NULL),
('8baf0b99-2774-4026-ad83-519a01d96217', 'ORD-202606-0017', '8f3e2b77-6b0c-40ad-a0a4-49ba8101a086', '2ae67f6b-044d-4b66-b9ba-bb48457b9bc0', 'CANCELLED', 'ZELLE', '8.00', '0.00', '8.00', 0, 0, 0, 'Cancelled Salad Potato', '{"name": "Sophia Wright", "phone": "07700900010", "dietaryTags": ["LOW_SALT"], "dietaryNotesText": "Minimal salt", "paymentPreference": "ZELLE", "loyaltyPointsBefore": 8}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_13", "name": "Side Salad", "unitPrice": 1.5}], "totalPrice": 8, "subtotalPrice": 8, "rewardDiscountPrice": 0}', '2026-05-21 10:10:37', '2026-05-22 10:10:37', NULL, '2026-05-22 10:10:37'),
('bb61c62f-73d6-4706-8aad-6c9718872847', 'ORD-202606-0015', '43defe1f-42e7-4da6-bd03-f4b76f6372c9', 'c3a79898-52c4-487b-97d8-ebc5660cccae', 'TODO', 'CASH', '8.50', '0.00', '8.50', 0, 8, 0, 'Gluten-Free Quick Lunch', '{"name": "Harry Wilson", "phone": "07700900005", "dietaryTags": ["GLUTEN_FREE"], "dietaryNotesText": "Gluten intolerance", "paymentPreference": "CASH", "loyaltyPointsBefore": 300}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_6", "name": "Coleslaw", "unitPrice": 2}], "totalPrice": 8.5, "subtotalPrice": 8.5, "rewardDiscountPrice": 0}', '2026-05-30 10:10:37', '2026-05-31 10:10:37', NULL, NULL),
('bf91da03-4e84-4473-b486-5606c27f1dea', 'ORD-202606-009', '98d612f0-6e27-4943-acc3-f49f7c418b91', 'ebf83813-4360-44d7-b639-747c1917dc44', 'IN_PROGRESS', 'ZELLE', '12.00', '0.00', '12.00', 0, 12, 0, 'High Protein Gym Special', '{"name": "Oscar Johnson", "phone": "07700900009", "dietaryTags": ["HIGH_PROTEIN"], "dietaryNotesText": "High protein meal", "paymentPreference": "CREDIT_CARD", "loyaltyPointsBefore": 388}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_11", "name": "Chicken breast", "unitPrice": 3.5}, {"id": "top_12", "name": "Cottage Cheese", "unitPrice": 2}], "totalPrice": 12, "subtotalPrice": 12, "rewardDiscountPrice": 0}', '2026-06-01 10:10:37', '2026-06-02 10:10:37', NULL, NULL),
('c3f4e9df-7776-4b3c-bfc3-8d41e157696d', 'ORD-202606-005', '43defe1f-42e7-4da6-bd03-f4b76f6372c9', 'c3a79898-52c4-487b-97d8-ebc5660cccae', 'DONE', 'CASH', '8.50', '0.00', '8.50', 0, 8, 0, 'Gluten-Free Veggie Delight', '{"name": "Harry Wilson", "phone": "07700900005", "dietaryTags": ["GLUTEN_FREE"], "dietaryNotesText": "Gluten intolerance", "paymentPreference": "CASH", "loyaltyPointsBefore": 292}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_6", "name": "Coleslaw", "unitPrice": 2}], "totalPrice": 8.5, "subtotalPrice": 8.5, "rewardDiscountPrice": 0}', '2026-05-23 10:10:37', '2026-05-24 10:10:37', '2026-05-24 10:10:37', NULL),
('cf57fe18-b584-4ce0-a14e-50086485c022', 'ORD-202606-002', '5dfbbbd4-2cb8-4e35-bb78-44ecd130857d', '2ae67f6b-044d-4b66-b9ba-bb48457b9bc0', 'DONE', 'CASH', '7.70', '0.00', '7.70', 0, 7, 0, 'Dairy-Free Potato with Extra Beans', '{"name": "Amelia Davies", "phone": "07700900002", "dietaryTags": ["DAIRY_FREE"], "dietaryNotesText": "Dairy-free diet", "paymentPreference": "CASH", "loyaltyPointsBefore": 38}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_1", "name": "Baked Beans", "unitPrice": 1.2}], "totalPrice": 7.7, "subtotalPrice": 7.7, "rewardDiscountPrice": 0}', '2026-05-29 10:10:37', '2026-05-30 10:10:37', '2026-05-30 10:10:37', NULL),
('deb4ac75-401e-4472-ae2b-d2a7cb866f8a', 'ORD-202606-0014', 'f1ebd43f-1a7b-45ad-879b-f484bbef5440', 'ebf83813-4360-44d7-b639-747c1917dc44', 'IN_PROGRESS', 'CASH', '13.50', '0.00', '13.50', 0, 13, 0, 'Double Tuna Family Pack', '{"name": "George Taylor", "phone": "07700900003", "dietaryTags": ["PESCATARIAN"], "dietaryNotesText": "Clean ingredients", "paymentPreference": "CASH", "loyaltyPointsBefore": 210}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_3", "name": "Tuna Mayo", "unitPrice": 3}, {"id": "top_3_extra", "name": "Extra Tuna", "unitPrice": 4}], "totalPrice": 13.5, "subtotalPrice": 13.5, "rewardDiscountPrice": 0}', '2026-06-02 10:10:37', '2026-06-03 10:10:37', NULL, NULL),
('e291af7c-3064-491d-86d6-51b8957f682d', 'ORD-202606-001', '776012c8-ec06-4bc7-825d-951426ed49b2', '7c2d26f5-9ad0-4aa6-b2be-3376231f8563', 'DONE', 'CASH', '8.90', '0.00', '8.90', 0, 8, 0, 'Plain Jacket with Beans & Cheddar', '{"name": "Oliver Smith", "phone": "07700900001", "dietaryTags": ["NUT_FREE"], "dietaryNotesText": "Allergic to peanuts", "paymentPreference": "CASH", "loyaltyPointsBefore": 112}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_1", "name": "Baked Beans", "unitPrice": 1.2}, {"id": "top_2", "name": "Cheddar Cheese", "unitPrice": 1.2}], "totalPrice": 8.9, "subtotalPrice": 8.9, "rewardDiscountPrice": 0}', '2026-05-31 10:10:37', '2026-06-01 10:10:37', '2026-06-01 10:10:37', NULL),
('e66b3ad3-beca-4cfe-a31b-1c0755d74689', 'ORD-338845-706', NULL, '2ae67f6b-044d-4b66-b9ba-bb48457b9bc0', 'DONE', 'CASH', '31.19', '0.00', '31.19', 0, 2, 0, 'Sweet Potato Base with 3 toppings', 'null', '{"base": {"id": "ac2b8fa6-6175-4154-a1d5-a50939ec8192", "name": "Sweet Potato Base", "unitPrice": 6.49}, "toppings": [{"id": "696d1163-25d9-4490-b658-783f5b7dd1e1", "name": "Baked Beans", "unitPrice": 1.2}, {"id": "3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37", "name": "Cheddar Cheese", "unitPrice": 1.5}, {"id": "fc982aa0-e309-407e-8dd3-05696d5e0ccc", "name": "Tuna Mayo", "unitPrice": 2}], "totalPrice": 31.19, "subtotalPrice": 31.19, "rewardDiscountPrice": 0}', '2026-06-03 07:05:38', '2026-06-03 07:06:01', '2026-06-03 07:06:01', NULL),
('f19a1b58-0307-42c7-8841-c83fb05dccbd', 'ORD-202606-0016', '98d612f0-6e27-4943-acc3-f49f7c418b91', '7c2d26f5-9ad0-4aa6-b2be-3376231f8563', 'DONE', 'CREDIT_CARD', '12.00', '10.00', '2.00', 1, 2, 100, 'Post-Workout Chicken Special', '{"name": "Oscar Johnson", "phone": "07700900009", "dietaryTags": ["HIGH_PROTEIN"], "dietaryNotesText": "High protein meal", "paymentPreference": "CREDIT_CARD", "loyaltyPointsBefore": 500}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_11", "name": "Chicken breast", "unitPrice": 3.5}, {"id": "top_12", "name": "Cottage Cheese", "unitPrice": 2}], "totalPrice": 2, "subtotalPrice": 12, "rewardDiscountPrice": 10}', '2026-04-18 10:10:37', '2026-04-19 10:10:37', '2026-04-19 10:10:37', NULL),
('f7740bad-b54a-4621-8f28-659d36f460f2', 'ORD-202606-0011', 'e1ddf713-bf5e-4010-b9f5-836a39ccd40b', '7c2d26f5-9ad0-4aa6-b2be-3376231f8563', 'TODO', 'CASH', '8.90', '0.00', '8.90', 0, 8, 0, 'Traditional British Classic', '{"name": "William Walker", "phone": "07700900011", "dietaryTags": ["TRADITIONAL"], "dietaryNotesText": "Traditional toppings", "paymentPreference": "ZELLE", "loyaltyPointsBefore": 42}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_1", "name": "Baked Beans", "unitPrice": 1.2}, {"id": "top_2", "name": "Cheddar Cheese", "unitPrice": 1.2}], "totalPrice": 8.9, "subtotalPrice": 8.9, "rewardDiscountPrice": 0}', '2026-06-01 10:10:37', '2026-06-02 10:10:37', NULL, NULL),
('f940d7da-0d52-4d02-9f45-e93ba20e1cdc', 'ORD-202606-0012', '501e614b-b524-4b6c-9162-b8ed13fb88ba', '2ae67f6b-044d-4b66-b9ba-bb48457b9bc0', 'DONE', 'ZELLE', '9.50', '0.00', '9.50', 0, 9, 0, 'Halal Coleslaw Special', '{"name": "Grace Robinson", "phone": "07700900012", "dietaryTags": ["HALAL_COMPLIANT"], "dietaryNotesText": "Strict Halal diet", "paymentPreference": "ZELLE", "loyaltyPointsBefore": 101}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_6", "name": "Coleslaw", "unitPrice": 2}, {"id": "top_10", "name": "Plain Cheese", "unitPrice": 1}], "totalPrice": 9.5, "subtotalPrice": 9.5, "rewardDiscountPrice": 0}', '2026-04-03 10:10:37', '2026-04-04 10:10:37', '2026-04-04 10:10:37', NULL),
('fb2179a1-c666-4f1b-8e01-31765fa93fbf', 'ORD-202606-0020', '6881c530-8c1d-4942-8629-42085b7783db', 'c3a79898-52c4-487b-97d8-ebc5660cccae', 'TODO', 'CASH', '10.50', '0.00', '10.50', 0, 10, 0, 'Extra Butter & Cheese Delight', '{"name": "Isla Brown", "phone": "07700900004", "dietaryTags": ["EXTRA_CHEESE"], "dietaryNotesText": "Extra butter and cheese", "paymentPreference": "CASH", "loyaltyPointsBefore": 130}', '{"base": {"id": "base_1", "name": "Jacket Potato", "unitPrice": 6.5}, "toppings": [{"id": "top_4", "name": "Extra Cheese", "unitPrice": 2}, {"id": "top_5", "name": "Bacon", "unitPrice": 2}], "totalPrice": 10.5, "subtotalPrice": 10.5, "rewardDiscountPrice": 0}', '2026-06-02 10:10:37', '2026-06-03 10:10:37', NULL, NULL);

-- Table structure for `sale_order_item`
DROP TABLE IF EXISTS `sale_order_item`;
CREATE TABLE `sale_order_item` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `menuItemId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `category` enum('BASE','TOPPING') COLLATE utf8mb4_unicode_ci NOT NULL,
  `itemName` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `unitPrice` decimal(10,2) NOT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `lineTotalPrice` decimal(10,2) NOT NULL,
  `isRewardFree` tinyint(1) NOT NULL DEFAULT '0',
  `sortOrder` int NOT NULL DEFAULT '0',
  `snapshot` json DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `sale_order_item_orderId_idx` (`orderId`),
  KEY `sale_order_item_menuItemId_idx` (`menuItemId`),
  CONSTRAINT `sale_order_item_menuItemId_fkey` FOREIGN KEY (`menuItemId`) REFERENCES `menu_item` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `sale_order_item_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `sale_order` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `sale_order_item`
INSERT INTO `sale_order_item` (`id`, `orderId`, `menuItemId`, `category`, `itemName`, `unitPrice`, `quantity`, `lineTotalPrice`, `isRewardFree`, `sortOrder`, `snapshot`) VALUES
('02e472a2-013d-433d-a580-044a96eaabd2', 'c3f4e9df-7776-4b3c-bfc3-8d41e157696d', '83294a0f-4471-43ea-9703-70f2de85573b', 'TOPPING', 'Sour Cream & Chives', '1.00', 1, '1.00', 0, 1, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('05115f2c-482e-4bec-8df4-61225b86394a', 'c3f4e9df-7776-4b3c-bfc3-8d41e157696d', 'ac2b8fa6-6175-4154-a1d5-a50939ec8192', 'BASE', 'Sweet Potato Base', '6.49', 1, '6.49', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('05647d02-0b1f-4782-a498-013b487a6b5a', '8baf0b99-2774-4026-ad83-519a01d96217', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 1, '1.50', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('0d2a546a-18e5-4513-a454-85c016993840', '124368da-69e2-40b2-9912-65a298294023', 'ac2b8fa6-6175-4154-a1d5-a50939ec8192', 'BASE', 'Sweet Potato Base', '6.49', 1, '6.49', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('0f4496b2-3908-4f11-9048-ae16215501b7', '4d405554-6248-4fcf-bd57-702516511349', '23a7b0c8-69d5-40cc-a518-0f9b766684fa', 'BASE', 'Large Baked Potato', '7.99', 1, '7.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('111aaa47-463e-4b11-912a-da479aac6a2e', '097b7145-16da-41b2-a101-a5924d9fadaa', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 2, '3.00', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('1a7a6f2d-8d17-4c03-bb0d-eb668078ca3a', '5f776219-98a7-4520-b671-27055f1f1b75', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 1, '1.50', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('1b6591fa-170e-4fb5-b0c5-0d1f4b4543c2', 'f19a1b58-0307-42c7-8841-c83fb05dccbd', 'f66d3d5a-827c-429f-ae6f-ee69c6d217c4', 'TOPPING', 'Pulled Pork', '4.00', 1, '4.00', 1, 1, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('1ba30939-5d54-4a31-ad59-eced16cd83c0', 'bf91da03-4e84-4473-b486-5606c27f1dea', 'f66d3d5a-827c-429f-ae6f-ee69c6d217c4', 'TOPPING', 'Pulled Pork', '4.00', 1, '4.00', 0, 1, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('24832cc4-6e08-4c4d-8651-2c6224cffaea', 'e291af7c-3064-491d-86d6-51b8957f682d', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 1, '1.50', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('3272a7e1-3892-4e34-a6bf-dc836b0f5487', 'f940d7da-0d52-4d02-9f45-e93ba20e1cdc', 'ac2b8fa6-6175-4154-a1d5-a50939ec8192', 'BASE', 'Sweet Potato Base', '6.49', 1, '6.49', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('3d427408-6099-48f1-9325-4f1b117f6684', '5f776219-98a7-4520-b671-27055f1f1b75', '23a7b0c8-69d5-40cc-a518-0f9b766684fa', 'BASE', 'Large Baked Potato', '7.99', 1, '7.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('40cbdd44-b947-41e5-b308-bef720faae1d', '097b7145-16da-41b2-a101-a5924d9fadaa', '5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'BASE', 'Classic Jacket Potato', '5.99', 1, '5.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('41da33d5-d25b-4312-a80c-04cf2a369642', '8841ccf2-e8fc-4579-863c-dfbac1eb5676', '5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'BASE', 'Classic Jacket Potato', '5.99', 1, '5.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('460416ce-7466-4e1e-80f4-a205afb8ba5f', 'fb2179a1-c666-4f1b-8e01-31765fa93fbf', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 2, '3.00', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('4ec590e9-44f2-405e-844a-d50ba3528434', 'f940d7da-0d52-4d02-9f45-e93ba20e1cdc', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 1, '1.50', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('63e8ad5f-281c-4210-9f1b-80d26819c2fd', 'f7740bad-b54a-4621-8f28-659d36f460f2', '696d1163-25d9-4490-b658-783f5b7dd1e1', 'TOPPING', 'Baked Beans', '1.20', 1, '1.20', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('65606285-73ff-4a8b-b13a-ff5dd7e8b64c', 'e66b3ad3-beca-4cfe-a31b-1c0755d74689', 'fc982aa0-e309-407e-8dd3-05696d5e0ccc', 'TOPPING', 'Tuna Mayo', '2.00', 5, '10.00', 0, 3, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "fc982aa0-e309-407e-8dd3-05696d5e0ccc"}'),
('6cc7ca5e-f67c-4fd1-a88f-aa6db6df2f09', '4a42f0d5-ed83-4206-8f1b-297500c09f30', '4699e6d0-09ee-4203-9e5e-0aa2b0941e51', 'TOPPING', 'Spicy Beef Chilli', '3.50', 1, '3.50', 0, 1, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('6df35e3f-ebd7-4b6f-afe9-42d938650b98', '097b7145-16da-41b2-a101-a5924d9fadaa', 'f66d3d5a-827c-429f-ae6f-ee69c6d217c4', 'TOPPING', 'Pulled Pork', '4.00', 1, '4.00', 1, 2, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('70592273-1c10-427c-9c68-212f2d0fb533', 'deb4ac75-401e-4472-ae2b-d2a7cb866f8a', '23a7b0c8-69d5-40cc-a518-0f9b766684fa', 'BASE', 'Large Baked Potato', '7.99', 1, '7.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('74936527-bb6e-4bfa-94f9-873d79c43ddd', '124368da-69e2-40b2-9912-65a298294023', '83294a0f-4471-43ea-9703-70f2de85573b', 'TOPPING', 'Sour Cream & Chives', '1.00', 1, '1.00', 0, 1, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('7d2dbd63-236a-4395-bcae-4d75fe5f9136', 'cf57fe18-b584-4ce0-a14e-50086485c022', '696d1163-25d9-4490-b658-783f5b7dd1e1', 'TOPPING', 'Baked Beans', '1.20', 1, '1.20', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('8f0b644b-4ed3-4f31-98bb-5a517bbf122e', 'f7740bad-b54a-4621-8f28-659d36f460f2', '5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'BASE', 'Classic Jacket Potato', '5.99', 1, '5.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('9e540e27-e961-4f8b-ac74-29c7a993fc15', '8841ccf2-e8fc-4579-863c-dfbac1eb5676', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 1, '1.50', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('a078e6b4-03f1-4e98-87fa-6ba31060771c', '4a42f0d5-ed83-4206-8f1b-297500c09f30', '5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'BASE', 'Classic Jacket Potato', '5.99', 1, '5.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('a0adcc89-d0e7-4116-a2df-e037d7acb4b9', '62f7291d-0b1a-4c9a-98f8-bab24f052ad4', '83294a0f-4471-43ea-9703-70f2de85573b', 'TOPPING', 'Sour Cream & Chives', '1.00', 1, '1.00', 0, 1, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('a0caa87b-4d50-462d-97ee-1f803ada87b8', 'f7740bad-b54a-4621-8f28-659d36f460f2', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 1, '1.50', 0, 2, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('a5f35d07-22c4-4f7b-a08f-2876673c3498', 'bb61c62f-73d6-4706-8aad-6c9718872847', 'ac2b8fa6-6175-4154-a1d5-a50939ec8192', 'BASE', 'Sweet Potato Base', '6.49', 1, '6.49', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('ac7cc8ae-d0e0-4c9b-a64c-2dd392131b09', 'f19a1b58-0307-42c7-8841-c83fb05dccbd', '23a7b0c8-69d5-40cc-a518-0f9b766684fa', 'BASE', 'Large Baked Potato', '7.99', 1, '7.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('afeb2f9a-f833-4f95-b33a-b5bd5d7324d2', '4e23f89c-ae50-45e8-8f8e-35e917e84136', '5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'BASE', 'Classic Jacket Potato', '5.99', 1, '5.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('bb90aefc-0b22-4313-8e91-329fb47567b2', '8298b2d5-24f1-447e-b296-3669f044447c', '696d1163-25d9-4490-b658-783f5b7dd1e1', 'TOPPING', 'Baked Beans', '1.20', 1, '1.20', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('bc37f4de-d524-4b79-b468-1e26a0fe473b', 'e66b3ad3-beca-4cfe-a31b-1c0755d74689', '3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37', 'TOPPING', 'Cheddar Cheese', '1.50', 5, '7.50', 0, 2, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "3b03ca6a-3cdf-43b0-b4e9-0e50d5f16f37"}'),
('c5761de9-5ede-4b75-9dec-ba9dd469fdf6', 'cf57fe18-b584-4ce0-a14e-50086485c022', 'ac2b8fa6-6175-4154-a1d5-a50939ec8192', 'BASE', 'Sweet Potato Base', '6.49', 1, '6.49', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('c6f80a52-0a39-40b8-a2a0-17727960cc2b', 'e291af7c-3064-491d-86d6-51b8957f682d', '5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'BASE', 'Classic Jacket Potato', '5.99', 1, '5.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('c81c3e3b-2457-4f35-87c5-78b69df2d420', 'e291af7c-3064-491d-86d6-51b8957f682d', '696d1163-25d9-4490-b658-783f5b7dd1e1', 'TOPPING', 'Baked Beans', '1.20', 1, '1.20', 0, 2, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('d86c6362-d10a-42de-9821-d04e86bbdd30', 'fb2179a1-c666-4f1b-8e01-31765fa93fbf', 'f66d3d5a-827c-429f-ae6f-ee69c6d217c4', 'TOPPING', 'Pulled Pork', '4.00', 1, '4.00', 0, 2, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('d897c436-6717-469b-9760-bb4e4190d641', '8baf0b99-2774-4026-ad83-519a01d96217', '5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'BASE', 'Classic Jacket Potato', '5.99', 1, '5.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('de83b805-c047-489a-a7f7-1566b4ac70af', '4d405554-6248-4fcf-bd57-702516511349', 'fc982aa0-e309-407e-8dd3-05696d5e0ccc', 'TOPPING', 'Tuna Mayo', '2.00', 1, '2.00', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('e10fc599-66f4-4d4a-91e3-162be829241f', '8298b2d5-24f1-447e-b296-3669f044447c', '5b8cbabe-33c2-4c42-8df8-b419cf45e6b1', 'BASE', 'Classic Jacket Potato', '5.99', 1, '5.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('e4e4f9fd-7357-490e-b44e-c582df2a5ce0', 'e66b3ad3-beca-4cfe-a31b-1c0755d74689', '696d1163-25d9-4490-b658-783f5b7dd1e1', 'TOPPING', 'Baked Beans', '1.20', 6, '7.20', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "696d1163-25d9-4490-b658-783f5b7dd1e1"}'),
('e65c50b1-ae5a-4b3f-8385-9cf3c5e379c9', 'e66b3ad3-beca-4cfe-a31b-1c0755d74689', 'ac2b8fa6-6175-4154-a1d5-a50939ec8192', 'BASE', 'Sweet Potato Base', '6.49', 1, '6.49', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "ac2b8fa6-6175-4154-a1d5-a50939ec8192"}'),
('e799cde2-8da8-46e1-b5fa-ad01f9bdbf77', 'bb61c62f-73d6-4706-8aad-6c9718872847', '83294a0f-4471-43ea-9703-70f2de85573b', 'TOPPING', 'Sour Cream & Chives', '1.00', 1, '1.00', 0, 1, '{"category": "TOPPING", "stockState": "OUT_OF_STOCK", "originalMenuItemId": "mock_id"}'),
('ede690db-fcd2-475c-871b-e5cd5d85c601', '4e23f89c-ae50-45e8-8f8e-35e917e84136', '696d1163-25d9-4490-b658-783f5b7dd1e1', 'TOPPING', 'Baked Beans', '1.20', 1, '1.20', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('fa348c2f-755b-4505-8e1c-f22f21145de2', 'deb4ac75-401e-4472-ae2b-d2a7cb866f8a', 'fc982aa0-e309-407e-8dd3-05696d5e0ccc', 'TOPPING', 'Tuna Mayo', '2.00', 2, '4.00', 0, 1, '{"category": "TOPPING", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('fbc9055d-5d8f-4d5c-82f1-64f5a3ed0a2d', 'bf91da03-4e84-4473-b486-5606c27f1dea', '23a7b0c8-69d5-40cc-a518-0f9b766684fa', 'BASE', 'Large Baked Potato', '7.99', 1, '7.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('fd913f43-7fb3-488b-9868-7f9929bfc326', 'fb2179a1-c666-4f1b-8e01-31765fa93fbf', '23a7b0c8-69d5-40cc-a518-0f9b766684fa', 'BASE', 'Large Baked Potato', '7.99', 1, '7.99', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}'),
('fdc35ff1-06f2-488b-8958-3c3c5953f437', '62f7291d-0b1a-4c9a-98f8-bab24f052ad4', 'ac2b8fa6-6175-4154-a1d5-a50939ec8192', 'BASE', 'Sweet Potato Base', '6.49', 1, '6.49', 0, 0, '{"category": "BASE", "stockState": "IN_STOCK", "originalMenuItemId": "mock_id"}');

-- Table structure for `sms_feedback`
DROP TABLE IF EXISTS `sms_feedback`;
CREATE TABLE `sms_feedback` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `smsBody` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `sentimentScore` int NOT NULL,
  `actionableNeed` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `receivedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `sms_feedback_customerId_receivedAt_idx` (`customerId`,`receivedAt`),
  CONSTRAINT `sms_feedback_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `sms_feedback`
SET FOREIGN_KEY_CHECKS = 1;
