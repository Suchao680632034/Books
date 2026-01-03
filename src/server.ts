import express, {Request, Response} from 'express'
import {getBookById, getBooksByCategory, getAllBooks, addBook} from './repository/EventRepositoryDb'
import Book from './models/Event'
import { get } from 'node:http'

const app = express()
const port = 3000
app.use(express.json())

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`)
})
app.get('/test', (req: Request, res: Response) => {
    const id = req.query.id;
    const output = `id: ${id}`;
    res.send(output);
})



app.get('/test', (req, res) => {
    let returnObj = {
        name: 'test',
        age: 20,
        address: 'Thai'
    }
    res.send(returnObj);
})


app.get("/books", (req, res) => {
    if (req.query.category) {
        const category = req.query.category;
        getBooksByCategory(category as string).then((filteredBooks: Book[]) => {
        res.json(filteredBooks);
        });
    } else {
        getAllBooks().then((books: Book[]) => {
        res.send(books);
        });
    }
});

app.post("/books", (req, res) => {
    const newBook: Book = req.body;
    addBook(newBook);
    res.json(newBook);
});


app.get("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    getBookById(id).then((book: Book | undefined) => {
        if (book) {
            res.json(book);
        } else {
            res.status(404).send({message: "Book not found"});
        }
    });
});











