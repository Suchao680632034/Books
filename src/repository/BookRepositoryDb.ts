// import Book from '../models/Book';
// import * as db from '../db';


// export async function getBooksByCategory(category: string): Promise<Book[]> {
//     const result = await db.query('SELECT * FROM books WHERE category = $1', [category]);
//     return result.rows as Book[];
// }

// export async function getAllBooks(): Promise<Book[]> {
//     const result = await db.query('SELECT * FROM books');
//     return result.rows as Book[];
// }
// export async function addBook(newBook: Book): Promise<Book> {
//     // Convert published_date to Date if it's a string
//     const publishedDate = typeof newBook.published_date === 'string' 
//         ? new Date(newBook.published_date) 
//         : newBook.published_date;
    
//     const result = await db.query(
//         'INSERT INTO books (category, title, description, author, published_date, publisher, pages, isbn) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
//         [newBook.category, newBook.title, newBook.description, newBook.author, publishedDate.toISOString(), newBook.publisherId, newBook.pages, newBook.isbn]
//     );
//     return result.rows[0] as Book;
// }

// export async function getBookById(id: number): Promise<Book | undefined> {
//     const result = await db.query('SELECT * FROM books WHERE id = $1', [id]);
//     const books = result.rows as Book[];
//     return books.length > 0 ? books[0] : undefined;
// }
