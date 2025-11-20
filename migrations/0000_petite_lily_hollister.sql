CREATE TABLE "bakeries" (
	"id" text PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"description" text NOT NULL,
	"location" varchar(255) NOT NULL,
	"opening_time" time(0),
	"closing_time" time(0),
	CONSTRAINT "bakeries_location_unique" UNIQUE("location")
);
