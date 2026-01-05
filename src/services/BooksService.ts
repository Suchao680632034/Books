import type { BookModel as Book } from '../generated/prisma/models/Book';
import * as repo from "../repository/BooksRepositoryPrisma";

export function getBooksByCategory(category: string): Promise<Book[]> {
    return repo.getBooksByCategory(category);
}

export function getAllBooks(): Promise<Book[]> {
    return repo.getAllBooks();
}

export function addBook(newBook: Book): Promise<Book> {
    return repo.addBook(newBook);
}

export function getBookById(id: number) {
    return repo.getBookById(id);
}