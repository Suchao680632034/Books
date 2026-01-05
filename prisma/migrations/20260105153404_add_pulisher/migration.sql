/*
  Warnings:

  - You are about to drop the column `publisherID` on the `Book` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Book" DROP CONSTRAINT "Book_publisherID_fkey";

-- AlterTable
ALTER TABLE "Book" DROP COLUMN "publisherID",
ADD COLUMN     "publisherId" INTEGER;

-- AddForeignKey
ALTER TABLE "Book" ADD CONSTRAINT "Book_publisherId_fkey" FOREIGN KEY ("publisherId") REFERENCES "Publisher"("id") ON DELETE SET NULL ON UPDATE CASCADE;
