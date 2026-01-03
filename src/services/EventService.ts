import Book from "../models/Event";
import * as repo from "../repository/EventRepositoryDb";

export function getBooksByCategory(category: string): Promise<Book[]> {
    return repo.getBooksByCategory(category);
}

export function getAllBooks(): Promise<Book[]> {
    return repo.getAllBooks();
}

export function addBook(newBook: Book): Promise<Book> {
    return repo.addBook(newBook);
}

export function getBookById(id: number): Promise<Book | undefined> {
    return repo.getBookById(id);
}