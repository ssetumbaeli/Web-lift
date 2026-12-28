CREATE TABLE `siteListings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ownerName` varchar(120) NOT NULL,
	`websiteName` varchar(160) NOT NULL,
	`url` varchar(2048) NOT NULL,
	`category` varchar(80) NOT NULL,
	`description` text NOT NULL,
	`visits` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `siteListings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `siteReviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`siteId` int NOT NULL,
	`reviewerName` varchar(120) NOT NULL,
	`usability` int NOT NULL,
	`design` int NOT NULL,
	`content` int NOT NULL,
	`overall` int NOT NULL,
	`comment` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `siteReviews_id` PRIMARY KEY(`id`)
);
