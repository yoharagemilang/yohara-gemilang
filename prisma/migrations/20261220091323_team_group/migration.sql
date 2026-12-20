-- CreateEnum
CREATE TYPE "TeamGroup" AS ENUM ('LEADERSHIP', 'CORE', 'TEAM');

-- DropIndex
DROP INDEX "team_members_isPublished_sortOrder_idx";

-- AlterTable
ALTER TABLE "team_members" ADD COLUMN     "group" "TeamGroup" NOT NULL DEFAULT 'CORE';

-- CreateIndex
CREATE INDEX "team_members_isPublished_group_sortOrder_idx" ON "team_members"("isPublished", "group", "sortOrder");
