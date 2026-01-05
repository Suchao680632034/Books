/*
  Warnings:

  - You are about to drop the `publisher` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Book" DROP CONSTRAINT "Book_publisherID_fkey";

-- AlterTable
ALTER TABLE "Book" ALTER COLUMN "publisherID" DROP NOT NULL;

-- DropTable
DROP TABLE "publisher";

-- CreateTable
CREATE TABLE "Publisher" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT NOT NULL,

    CONSTRAINT "Publisher_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Book" ADD CONSTRAINT "Book_publisherID_fkey" FOREIGN KEY ("publisherID") REFERENCES "Publisher"("id") ON DELETE SET NULL ON UPDATE CASCADE;
