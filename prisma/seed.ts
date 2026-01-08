import { createBooks } from "../src/db/createBooks";
import { createPublishers } from "../src/db/createPublishers";
import { createAuthors } from "../src/db/createAuthors";
import { prisma } from "../src/lib/prisma";

async function seedData() {
    await prisma.bookAuthor.deleteMany();
    await prisma.author.deleteMany();
    await prisma.book.deleteMany();
    await prisma.publisher.deleteMany();
    
    await createPublishers();
    await createBooks();
    await createAuthors();
}

seedData()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });