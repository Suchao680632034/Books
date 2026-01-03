import pg from 'pg';
import Book from '../models/Event';
const { Pool } = pg;


const pool = new pg.Pool({
    user: 'admin',
    password: 'admin123',
    host: 'localhost',
    port: 5432,
    database: 'myDatabase',
});

export async function getBooksByCategory(category: string): Promise<Book[]> {
    const result = await pool.query('SELECT * FROM books WHERE category = $1', [category]);
    return result.rows as Book[];
}

export async function getAllBooks(): Promise<Book[]> {
    const result = await pool.query('SELECT * FROM books');
    return result.rows as Book[];
}

export async function addBook(newBook: Book): Promise<Book> {
    const result = await pool.query(
        'INSERT INTO books (category, title, description, author, publishedDate, publisher, pages, isbn) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
        [newBook.category, newBook.title, newBook.description, newBook.author, newBook.publishedDate, newBook.publisher, newBook.pages, newBook.isbn]
    );
    return result.rows[0] as Book;
}

export async function getBookById(id: number): Promise<Book | undefined> {
    const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
    const books = result.rows as Book[];
    return books.length > 0 ? books[0] : undefined;
}
