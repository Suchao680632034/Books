import type { BookModel as Book } from '../generated/prisma/models/Book';
import * as repo from "../repository/BooksRepositoryPrisma";

export function getBooksByCategory(category: string){
    return repo.getBooksByCategory(category);
}

export function getAllBooks() {
    return repo.getAllBooksWithPublisher();
}

export function addBook(newBook: Book){
    return repo.addBook(newBook);
}

export function getBookById(id: number) {
    return repo.getBookById(id);
}