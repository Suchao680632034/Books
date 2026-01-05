import {createBooks} from "../src/db/createBooks.ts";
import {prisma} from "../src/lib/prisma.ts";


const seedData = async ()=> {
   await prisma.book.deleteMany();
   await prisma.publisher.deleteMany();
   await createBooks();
}
await seedData();




