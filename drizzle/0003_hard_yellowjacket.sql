CREATE TABLE `agencies` (
	`id` int AUTO_INCREMENT NOT NULL,
	`agencyCode` varchar(30) NOT NULL,
	`agencyName` varchar(255) NOT NULL,
	`contactPerson` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`phone` varchar(30) NOT NULL,
	`city` varchar(100),
	`commissionRate` varchar(20) DEFAULT '15.00',
	`status` enum('active','pending','suspended') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `agencies_id` PRIMARY KEY(`id`),
	CONSTRAINT `agencies_agencyCode_unique` UNIQUE(`agencyCode`)
);
--> statement-breakpoint
CREATE TABLE `student_documents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentId` int NOT NULL,
	`studentCode` varchar(30) NOT NULL,
	`documentType` varchar(100) NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`fileUrl` varchar(500) NOT NULL,
	`status` enum('pending_review','verified','rejected') NOT NULL DEFAULT 'pending_review',
	`uploadedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `student_documents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `students` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentCode` varchar(30) NOT NULL,
	`fullName` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`phone` varchar(30) NOT NULL,
	`passportNumber` varchar(50),
	`destinationCountry` varchar(100) DEFAULT 'UK',
	`targetUniversity` varchar(255),
	`targetProgram` varchar(255),
	`targetIntake` varchar(50) DEFAULT 'Sep 2026',
	`agencyId` int,
	`agencyCode` varchar(30),
	`currentStage` enum('lead','counselling','documents_pending','applied','conditional_offer','unconditional_offer','cas_issued','visa_approved','enrolled') NOT NULL DEFAULT 'lead',
	`counsellorNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `students_id` PRIMARY KEY(`id`),
	CONSTRAINT `students_studentCode_unique` UNIQUE(`studentCode`)
);
