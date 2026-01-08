export default interface Book {
    id: number;
    category: string;
    title: string;
    description: string;
    bookAuthors: string;
    published_date: Date;
    publisherID: number;
    pages: number;
    isbn: string;
}