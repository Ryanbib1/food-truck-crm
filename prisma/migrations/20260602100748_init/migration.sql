SET FOREIGN_KEY_CHECKS=0;
-- CreateTable
CREATE TABLE `account_user` (
    `id` VARCHAR(36) NOT NULL,
    `account` VARCHAR(50) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `role` ENUM('STAFF', 'ADMIN') NOT NULL,
    `displayName` VARCHAR(100) NOT NULL,
    `phone` VARCHAR(30) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `account_user_account_key`(`account`),
    UNIQUE INDEX `account_user_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `customer` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `phone` VARCHAR(30) NOT NULL,
    `email` VARCHAR(100) NULL,
    `dietaryNotesText` TEXT NULL,
    `dietaryTags` JSON NULL,
    `paymentPreference` ENUM('CASH', 'CREDIT_CARD', 'ZELLE') NULL,
    `loyaltyPoints` INTEGER NOT NULL DEFAULT 0,
    `visitCount` INTEGER NOT NULL DEFAULT 0,
    `lastVisitAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `customer_phone_key`(`phone`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `sale_order` (
    `id` VARCHAR(36) NOT NULL,
    `orderNumber` VARCHAR(40) NOT NULL,
    `customerId` VARCHAR(36) NULL,
    `createdById` VARCHAR(36) NOT NULL,
    `status` ENUM('TODO', 'IN_PROGRESS', 'DONE', 'CANCELLED') NOT NULL DEFAULT 'TODO',
    `paymentMethod` ENUM('CASH', 'CREDIT_CARD', 'ZELLE') NOT NULL,
    `subtotalPrice` DECIMAL(10, 2) NOT NULL,
    `rewardDiscountPrice` DECIMAL(10, 2) NOT NULL DEFAULT 0,
    `totalPrice` DECIMAL(10, 2) NOT NULL,
    `rewardApplied` BOOLEAN NOT NULL DEFAULT false,
    `loyaltyPointsEarned` INTEGER NOT NULL DEFAULT 0,
    `loyaltyPointsRedeemed` INTEGER NOT NULL DEFAULT 0,
    `buildTitle` VARCHAR(150) NOT NULL,
    `customerSnapshot` JSON NULL,
    `pricingSnapshot` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `completedAt` DATETIME(3) NULL,
    `cancelledAt` DATETIME(3) NULL,

    UNIQUE INDEX `sale_order_orderNumber_key`(`orderNumber`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `sale_order_item` (
    `id` VARCHAR(36) NOT NULL,
    `orderId` VARCHAR(36) NOT NULL,
    `menuItemId` VARCHAR(36) NULL,
    `category` ENUM('BASE', 'TOPPING') NOT NULL,
    `itemName` VARCHAR(120) NOT NULL,
    `unitPrice` DECIMAL(10, 2) NOT NULL,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `lineTotalPrice` DECIMAL(10, 2) NOT NULL,
    `isRewardFree` BOOLEAN NOT NULL DEFAULT false,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `snapshot` JSON NULL,

    INDEX `sale_order_item_orderId_idx`(`orderId`),
    INDEX `sale_order_item_menuItemId_idx`(`menuItemId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `menu_item` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `category` ENUM('BASE', 'TOPPING') NOT NULL,
    `price` DECIMAL(10, 2) NOT NULL,
    `stockState` ENUM('IN_STOCK', 'OUT_OF_STOCK') NOT NULL DEFAULT 'IN_STOCK',
    `isPremiumReward` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `menu_item_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `loyalty_programme` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(100) NOT NULL DEFAULT 'Default Programme',
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `pointsPerCompletedOrder` INTEGER NOT NULL DEFAULT 1,
    `rewardPointsCost` INTEGER NOT NULL DEFAULT 10,
    `rewardDescription` VARCHAR(255) NOT NULL,
    `rewardMeta` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `loyalty_ledger` (
    `id` VARCHAR(36) NOT NULL,
    `customerId` VARCHAR(36) NOT NULL,
    `orderId` VARCHAR(36) NULL,
    `changePoints` INTEGER NOT NULL,
    `balanceAfter` INTEGER NOT NULL,
    `reasonCode` VARCHAR(50) NOT NULL,
    `reasonDetail` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `loyalty_ledger_customerId_createdAt_idx`(`customerId`, `createdAt`),
    INDEX `loyalty_ledger_orderId_idx`(`orderId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `sale_order` ADD CONSTRAINT `sale_order_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sale_order` ADD CONSTRAINT `sale_order_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `account_user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sale_order_item` ADD CONSTRAINT `sale_order_item_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `sale_order`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sale_order_item` ADD CONSTRAINT `sale_order_item_menuItemId_fkey` FOREIGN KEY (`menuItemId`) REFERENCES `menu_item`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `loyalty_ledger` ADD CONSTRAINT `loyalty_ledger_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `loyalty_ledger` ADD CONSTRAINT `loyalty_ledger_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `sale_order`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
SET FOREIGN_KEY_CHECKS=1;