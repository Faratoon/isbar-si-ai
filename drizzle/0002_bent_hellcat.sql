CREATE TABLE `userSettings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`sunoApiKey` text,
	`customLlmKey` text,
	`customLlmUrl` varchar(512),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userSettings_id` PRIMARY KEY(`id`),
	CONSTRAINT `userSettings_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
ALTER TABLE `generations` ADD `model` varchar(32) DEFAULT 'V4_5';--> statement-breakpoint
ALTER TABLE `generations` ADD `language` varchar(32) DEFAULT 'English';--> statement-breakpoint
ALTER TABLE `generations` ADD `isPublic` tinyint DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `generations` ADD `shareSlug` varchar(32);--> statement-breakpoint
ALTER TABLE `users` ADD `freeSecondsUsed` float DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `generations` ADD CONSTRAINT `generations_shareSlug_unique` UNIQUE(`shareSlug`);