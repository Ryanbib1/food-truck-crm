SET FOREIGN_KEY_CHECKS=0;
-- DropForeignKey
ALTER TABLE `loyalty_ledger` DROP FOREIGN KEY `loyalty_ledger_customerId_fkey`;

-- DropForeignKey
ALTER TABLE `sale_order` DROP FOREIGN KEY `sale_order_createdById_fkey`;

-- DropForeignKey
ALTER TABLE `sale_order_item` DROP FOREIGN KEY `sale_order_item_orderId_fkey`;

-- DropIndex
DROP INDEX `sale_order_createdById_fkey` ON `sale_order`;

-- CreateTable
CREATE TABLE `location_context` (
    `id` VARCHAR(36) NOT NULL,
    `orderId` VARCHAR(36) NOT NULL,
    `gpsLat` DECIMAL(9, 6) NULL,
    `gpsLong` DECIMAL(9, 6) NULL,
    `tempF` DECIMAL(5, 2) NULL,
    `weatherCondition` VARCHAR(120) NULL,
    `capturedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `location_context_orderId_capturedAt_idx`(`orderId`, `capturedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `sms_feedback` (
    `id` VARCHAR(36) NOT NULL,
    `customerId` VARCHAR(36) NOT NULL,
    `smsBody` TEXT NOT NULL,
    `sentimentScore` INTEGER NOT NULL,
    `actionableNeed` VARCHAR(255) NOT NULL,
    `receivedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `sms_feedback_customerId_receivedAt_idx`(`customerId`, `receivedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `sale_order` ADD CONSTRAINT `sale_order_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `account_user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sale_order_item` ADD CONSTRAINT `sale_order_item_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `sale_order`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `loyalty_ledger` ADD CONSTRAINT `loyalty_ledger_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `location_context` ADD CONSTRAINT `location_context_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `sale_order`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sms_feedback` ADD CONSTRAINT `sms_feedback_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
SET FOREIGN_KEY_CHECKS=1;