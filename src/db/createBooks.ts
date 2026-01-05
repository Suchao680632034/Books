import { prisma } from '../lib/prisma';

export async function createBooks() {
    const FasaiPublisher = await prisma.publisher.create({
      data: {
        name: 'Fasai Publishing House',
        address: '123 Main St, Fiction City',
      },
    }); 
    const MangoBooks = await prisma.publisher.create({
      data: {
        name: 'Mango Books Ltd.',
        address: '456 Elm St, Storyville',
      },
    });
    const OceanicPress = await prisma.publisher.create({
      data: {
        name: 'Oceanic Press',
        address: '789 Pine St, Novel Town',
      },
    });


    const books = [
        {
            isbn: '978-0-7432-7356-5',
            category: 'Fiction',
            title: 'The Great Gatsby',
            description: 'A classic American novel set in the Jazz Age',
            author: 'F. Scott Fitzgerald',
            published_date: new Date('1925-04-10'),
            publisher: FasaiPublisher,
            pages: 180,
        },
        {
            isbn: '978-0-452-28423-4',
            category: 'Science Fiction',
            title: '1984',
            description: 'A dystopian novel about totalitarian surveillance',
            author: 'George Orwell',
            published_date: new Date('1949-06-08'),
            publisher: MangoBooks,
            pages: 328,
        },
        {
            isbn: '978-0-7475-3269-9',
            category: 'Fantasy',
            title: "Harry Potter and the Philosopher's Stone",
            description: "A young wizard's journey to Hogwarts",
            author: 'J.K. Rowling',
            published_date: new Date('1997-06-26'),
            publisher: OceanicPress,
            pages: 223,
        },
        {
            isbn: '978-0-385-50420-1',
            category: 'Mystery',
            title: 'The Da Vinci Code',
            description: 'A mystery thriller involving art and religion',
            author: 'Dan Brown',
            published_date: new Date('2003-03-18'),
            publisherId: FasaiPublisher,
            pages: 454,
        },
        {
            isbn: '978-0-14-143951-8',
            category: 'Romance',
            title: 'Pride and Prejudice',
            description: 'A romantic novel about manners and marriage',
            author: 'Jane Austen',
            published_date: new Date('1813-01-28'),
            publisher: FasaiPublisher,
            pages: 432,
        },
        {
            isbn: '978-0-06-231609-7',
            category: 'Non-Fiction',
            title: 'Sapiens: A Brief History of Humankind',
            description: 'An exploration of human history and evolution',
            author: 'Yuval Noah Harari',
            published_date: new Date('2011-09-04'),
            publisherId: FasaiPublisher,
            pages: 443,
        },
        {
            isbn: '978-0-451-52494-2',
            category: 'Horror',
            title: 'The Shining',
            description: 'A psychological horror novel set in an isolated hotel',
            author: 'Stephen King',
            published_date: new Date('1977-01-28'),
            publisher: FasaiPublisher,
            pages: 447,
        },
        {
            isbn: '978-1-451-64853-9',
            category: 'Biography',
            title: 'Steve Jobs',
            description: 'The exclusive biography of the Apple co-founder',
            author: 'Walter Isaacson',
            published_date: new Date('2011-10-24'),
            publisher: FasaiPublisher,
            pages: 656,
        },
    ];

    for (const book of books) {
        await prisma.book.create({
            data: book,
        });
    }

    console.log(`Seeded ${books.length} books successfully!`);
}