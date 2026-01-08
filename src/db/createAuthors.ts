import { prisma } from '../lib/prisma';

export async function createAuthors() {
    const authors = [
        {
            name: 'F. Scott Fitzgerald',
            bio: 'American novelist and short story writer',
        },
        {
            name: 'George Orwell',
            bio: 'English novelist and essayist',
        },
        {
            name: 'J.K. Rowling',
            bio: 'British author and philanthropist',
        },
        {
            name: 'Dan Brown',
            bio: 'American author of thriller fiction',
        },
        {
            name: 'Jane Austen',
            bio: 'English novelist known for her wit',
        },
        {
            name: 'Yuval Noah Harari',
            bio: 'Israeli historian and philosopher',
        },
        {
            name: 'Stephen King',
            bio: 'American author of horror and suspense',
        },
        {
            name: 'Walter Isaacson',
            bio: 'American author and journalist',
        },
    ];

    for (const author of authors) {
        await prisma.author.create({
            data: author,
        });
    }

    const responseAuthors = await prisma.author.findMany();
    const responseBooks = await prisma.book.findMany();

    await Promise.all([
        addBookToAuthor(responseAuthors[0].id, responseBooks[0].id),
        addBookToAuthor(responseAuthors[1].id, responseBooks[1].id),
        addBookToAuthor(responseAuthors[2].id, responseBooks[2].id),
        addBookToAuthor(responseAuthors[3].id, responseBooks[3].id),
        addBookToAuthor(responseAuthors[4].id, responseBooks[4].id),
        addBookToAuthor(responseAuthors[5].id, responseBooks[5].id),
        addBookToAuthor(responseAuthors[6].id, responseBooks[6].id),
        addBookToAuthor(responseAuthors[7].id, responseBooks[7].id),
    ]);

    const [authorsWithBooks, booksWithAuthors] = await Promise.all([
        prisma.author.findMany({
            include: {
                bookAuthors: {
                    include: {
                        book: true
                    }
                }
            }
        }),
        prisma.book.findMany({
            include: {
                bookAuthors: {
                    include: {
                        author: true
                    }
                }
            }
        })
    ]);

    console.log("Authors with their Books:", JSON.stringify(authorsWithBooks, null, 2));
    console.log("Books with their Authors:", JSON.stringify(booksWithAuthors, null, 2));
}

async function addBookToAuthor(authorId: number, bookId: number) {
    await prisma.bookAuthor.create({
        data: {
            authorId: authorId,
            bookId: bookId,
        },
    });
}