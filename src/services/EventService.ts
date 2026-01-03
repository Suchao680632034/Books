import Book from "../models/Event";
import { getAllBooks as allBooks , getBooksByCategory as booksByCategory, getBookById as bookByID , addBook as addNewBook } from "../repository/EventRepository";   

export function getBooksByCategory(category: string): Promise<Book[]> {
    return booksByCategory(category);
}

export function getAllBooks(): Promise<Book[]> {
    return allBooks();
}

export function addBook(newBook: Book): Promise<Book> {
    return addNewBook(newBook);
}

export function getBookById(id: number): Promise<Book | undefined> {
    return bookByID(id);
}