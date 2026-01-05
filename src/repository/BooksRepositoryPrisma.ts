import {prisma} from '../lib/prisma';
import type { BookModel as Book } from '../generated/prisma/models/Book';

export async function getBooksByCategory(category: string): Promise<Book[]> {
    return prisma.book.findMany({
        where: { category }
    });
}

export async function getAllBooks(): Promise<Book[]> {
    return  prisma.book.findMany();
}

export async function addBook(newBook: Book): Promise<Book> {
    return  prisma.book.create({
        data: {
            category: newBook.category,
            title: newBook.title,
            description: newBook.description,
            author: newBook.author,
            published_date: newBook.published_date,
            //publisher: newBook.publisher,
            pages: newBook.pages,
            isbn: newBook.isbn,
            
        }
    });
}

export async function getBookById(id: number) {
    return  prisma.book.findUnique({
        where: { id }
    });
}

