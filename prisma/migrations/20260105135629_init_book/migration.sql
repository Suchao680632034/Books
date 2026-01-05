/*
  Warnings:

  - Changed the type of `published_date` on the `Book` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Book" DROP COLUMN "published_date",
ADD COLUMN     "published_date" TIMESTAMP(3) NOT NULL;
