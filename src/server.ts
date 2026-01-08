import express, {Request, Response} from 'express'
import * as BooksService from './services/BooksService'
import type { BookModel as Book } from './generated/prisma/models/Book'

const app = express()
const port = 3000
app.use(express.json())

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

app.get("/books/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const book = await BooksService.getBookById(id);
        if (book) {
            res.json(book);
        } else {
            res.status(404).send({message: "Book not found"});
        }
    } catch (error) {
        res.status(500).json({error: 'Failed to fetch book'});
    }
});

app.get("/books", async (req, res) => {
    try {
        if (req.query.category) {
            const category = req.query.category as string;
            const filteredBooks = await BooksService.getBooksByCategory(category);
            res.json(filteredBooks);
        } else {
            const books = await BooksService.getAllBooks();
            res.send(books);
        }
    } catch (error) {
        res.status(500).json({error: 'Failed to fetch books'});
    }
});

app.post("/books", async (req, res) => {
    try {
        const newBook: Book = req.body;
        const savedBook = await BooksService.addBook(newBook);
        res.json(savedBook);
    } catch (error) {
        res.status(500).json({error: 'Failed to add book'});
    }
});

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`)
})