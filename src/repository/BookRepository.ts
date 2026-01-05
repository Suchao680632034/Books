// import type { BookModel as Book } from '../generated/prisma/models/Book';

// const books: Book[] = [
//     {
//         id: 1,
//         category: "Fiction",
//         title: "The Great Gatsby",
//         description: "A classic American novel set in the Jazz Age",
//         author: "F. Scott Fitzgerald",
//         published_date: new Date("1925-04-10")  ,
//         publisher: "Charles Scribner's Sons",
//         pages: 180,
//         isbn: "978-0-7432-7356-5",
//     },
//     {
//         id: 2,
//         category: "Science Fiction",
//         title: "1984",
//         description: "A dystopian novel about totalitarian surveillance",
//         author: "George Orwell",
//         published_date: new Date("1949-06-08"),
//         publisher: "Secker & Warburg",
//         pages: 328,
//         isbn: "978-0-452-28423-4",
//     },
//     {
//         id: 3,
//         category: "Fantasy",
//         title: "Harry Potter and the Philosopher's Stone",
//         description: "A young wizard's journey to Hogwarts",
//         author: "J.K. Rowling",
//         published_date: new Date("1997-06-26"),
//         publisher: "Bloomsbury",
//         pages: 223,
//         isbn: "978-0-7475-3269-9",
//     },
//     {
//         id: 4,
//         category: "Mystery",
//         title: "The Da Vinci Code",
//         description: "A mystery thriller involving art and religion",
//         author: "Dan Brown",
//         published_date: new Date("2003-03-18"),
//         publisher: "Doubleday",
//         pages: 454,
//         isbn: "978-0-385-50420-1",
//     },
//     {
//         id: 5,
//         category: "Romance",
//         title: "Pride and Prejudice",
//         description: "A romantic novel about manners and marriage",
//         author: "Jane Austen",
//         published_date: new Date("1813-01-28"),
//         publisher: "T. Egerton",
//         pages: 432,
//         isbn: "978-0-14-143951-8",
//     },
//     {
//         id: 6,
//         category: "Non-Fiction",
//         title: "Sapiens: A Brief History of Humankind",
//         description: "An exploration of human history and evolution",
//         author: "Yuval Noah Harari",
//         published_date: new Date("2011-09-04"),
//         publisher: "Harper",
//         pages: 443,
//         isbn: "978-0-06-231609-7",
//     },
// ];


// export function getBooksByCategory(category: string): Promise<Book[]> {
//     const filteredBooks = books.filter((book) => book.category === category);
//     return Promise.resolve(filteredBooks);
// }
// export function getAllBooks(): Promise<Book[]> {
//     return Promise.resolve(books);
// }
// export function addBook(newBook: Book): Promise<Book> {
//     newBook.id = books.length + 1;
//     books.push(newBook);
//     return Promise.resolve(newBook);
// }

// export function getBookById(id: number): Promise<Book | undefined> {
//     return Promise.resolve(books.find((book) => book.id === id));
// }



