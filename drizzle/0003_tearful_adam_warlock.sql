CREATE TABLE `voiceClones` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`taskId` varchar(128),
	`voiceId` varchar(128),
	`name` varchar(120),
	`sourceType` varchar(16) DEFAULT 'url',
	`voiceUrl` text,
	`uploadedUrl` text,
	`vocalStartS` float DEFAULT 0,
	`vocalEndS` float DEFAULT 10,
	`language` varchar(16) DEFAULT 'en',
	`vcStatus` enum('PENDING','SUCCESS','FAILED') NOT NULL DEFAULT 'PENDING',
	`vcErrorMessage` text,
	`vcCreatedAt` timestamp NOT NULL DEFAULT (now()),
	`vcUpdatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `voiceClones_id` PRIMARY KEY(`id`)
);
