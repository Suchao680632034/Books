import { prisma } from '../lib/prisma';

export async function createBooks() {
    const books = [
        {
            isbn: '978-0-7432-7356-5',
            category: 'Fiction',
            title: 'The Great Gatsby',
            description: 'A classic American novel set in the Jazz Age',
            published_date: new Date('1925-04-10'),
            pages: 180,
            publisherID: 1
        },
        {
            isbn: '978-0-452-28423-4',
            category: 'Science Fiction',
            title: '1984',
            description: 'A dystopian novel about totalitarian surveillance',
            published_date: new Date('1949-06-08'),
            pages: 328,
            publisherID: 2
        },
        {
            isbn: '978-0-7475-3269-9',
            category: 'Fantasy',
            title: "Harry Potter and the Philosopher's Stone",
            description: "A young wizard's journey to Hogwarts",
            published_date: new Date('1997-06-26'),
            pages: 223,
            publisherID: 3
        },
        {
            isbn: '978-0-385-50420-1',
            category: 'Mystery',
            title: 'The Da Vinci Code',
            description: 'A mystery thriller involving art and religion',
            published_date: new Date('2003-03-18'),
            pages: 454,
            publisherID: 4
        },
        {
            isbn: '978-0-14-143951-8',
            category: 'Romance',
            title: 'Pride and Prejudice',
            description: 'A romantic novel about manners and marriage',
            published_date: new Date('1813-01-28'),
            pages: 432,
            publisherID: 5
        },
        {
            isbn: '978-0-06-231609-7',
            category: 'Non-Fiction',
            title: 'Sapiens: A Brief History of Humankind',
            description: 'An exploration of human history and evolution',
            published_date: new Date('2011-09-04'),
            pages: 443,
            publisherID: 6
        },
        {
            isbn: '978-0-451-52494-2',
            category: 'Horror',
            title: 'The Shining',
            description: 'A psychological horror novel set in an isolated hotel',
            published_date: new Date('1977-01-28'),
            pages: 447,
            publisherID: 4
        },
        {
            isbn: '978-1-451-64853-9',
            category: 'Biography',
            title: 'Steve Jobs',
            description: 'The exclusive biography of the Apple co-founder',
            published_date: new Date('2011-10-24'),
            pages: 656,
            publisherID: 7
        },
    ];

    for (const book of books) {
        await prisma.book.create({
            data: book
        });
    }

    console.log(`Seeded ${books.length} books successfully!`);
}