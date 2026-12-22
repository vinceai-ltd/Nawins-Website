-- Admissions CRM, Lead Activity Audit, CEO Revenue Tracking, and College Roadshow 2027

CREATE TABLE IF NOT EXISTS `student_leads` (
  `id` int NOT NULL AUTO_INCREMENT,
  `referenceNumber` varchar(40) NOT NULL,
  `category` enum('Student Admissions','College Collaboration','University Partnership','Business Proposal','Careers','General Support','Spam') NOT NULL DEFAULT 'Student Admissions',
  `studentName` varchar(255) NOT NULL,
  `phone` varchar(30) NOT NULL,
  `email` varchar(255),
  `qualification` varchar(120),
  `preferredCourse` varchar(255),
  `preferredDestination` varchar(120),
  `preferredIntake` varchar(60),
  `budgetRange` varchar(100),
  `leadSource` varchar(120) DEFAULT 'Website',
  `campaign` varchar(120),
  `landingPage` varchar(255),
  `utmSource` varchar(120),
  `utmMedium` varchar(120),
  `utmCampaign` varchar(120),
  `utmContent` varchar(120),
  `assignedCounsellor` varchar(120),
  `status` enum('New Lead','Assigned','Contact Attempted','Contacted','Qualified','Counselling Booked','Counselling Completed','Documents Pending','Application Started','Application Submitted','Offer Received','Deposit Paid','Visa Applied','Visa Approved','Enrolled','Commission Pending','Revenue Received','Deferred','Lost','Invalid or Spam') NOT NULL DEFAULT 'New Lead',
  `nextFollowUp` timestamp NULL,
  `lastContactDate` timestamp NULL,
  `internalNotes` text,
  `lostReason` varchar(255),
  `consentGiven` int NOT NULL DEFAULT 1,
  `consentTimestamp` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `notificationStatus` enum('sent','pending_retry','skipped') NOT NULL DEFAULT 'pending_retry',
  `notificationAttempts` int NOT NULL DEFAULT 0,
  `isSynthetic` int NOT NULL DEFAULT 0,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `student_leads_referenceNumber_unique` (`referenceNumber`)
);

CREATE TABLE IF NOT EXISTS `lead_activities` (
  `id` int NOT NULL AUTO_INCREMENT,
  `leadId` int NOT NULL,
  `referenceNumber` varchar(40) NOT NULL,
  `actor` varchar(120) NOT NULL DEFAULT 'System',
  `action` varchar(120) NOT NULL,
  `details` text,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `revenue_records` (
  `id` int NOT NULL AUTO_INCREMENT,
  `universityName` varchar(255) NOT NULL,
  `studentReference` varchar(40) NOT NULL,
  `intake` varchar(60) NOT NULL,
  `expectedCommission` varchar(40) NOT NULL DEFAULT '0',
  `currency` varchar(10) NOT NULL DEFAULT 'INR',
  `expectedPaymentDate` timestamp NULL,
  `receivedAmount` varchar(40) NOT NULL DEFAULT '0',
  `receivedDate` timestamp NULL,
  `refundsOrClawbacks` varchar(40) NOT NULL DEFAULT '0',
  `notes` text,
  `isSynthetic` int NOT NULL DEFAULT 0,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `roadshow_registrations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `referenceNumber` varchar(40) NOT NULL,
  `registrationType` enum('college_workshop','student_counselling','student_event') NOT NULL,
  `fullName` varchar(255) NOT NULL,
  `phone` varchar(30) NOT NULL,
  `email` varchar(255),
  `collegeName` varchar(255),
  `campaignId` varchar(120),
  `eventId` varchar(120),
  `registrationSource` varchar(120),
  `counsellingInterest` varchar(255),
  `destination` varchar(120),
  `qualification` varchar(120),
  `isSynthetic` int NOT NULL DEFAULT 0,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `roadshow_registrations_referenceNumber_unique` (`referenceNumber`)
);
