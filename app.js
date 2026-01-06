import express from "express"
import * as db from "./data/book.js"

const PORT = 3010;
const app = express()

app.use(express.json())

app.get("/api/books/", (req, res) => {
    const books = db.getBooks()
    res.status(200).json(books)
})

app.get("/api/books/:id", (req, res) => {
    const id = +req.params.id;
    const book = db.getBookById(id)
    if(!book) {
        res.status(404).json({message: "Book not found"})
    }
    res.status(200).json(book)
})

app.post("/api/books/", (req, res) => {
    const {title, author, year} = req.body;
    if(!title || !author || !year) {
        res.status(400).json({message: "Invalid credential"})
    }
    const book = db.saveBook(title, author, year)
    res.status(201).json(book)
})

app.put("/api/books/:id", (req, res) => {
    const id = +req.params.id;
    const book = db.getBookById(id)
    if(!book) {
        res.status(404).json({message: "Book not found"})
    }
    const {title, author, year} = req.body;
    if(!title || !author || !year) {
        res.status(400).json({message: "Invalid credential"})
    }
    const newbook = db.updateBook(id, title, author, year)
    res.status(200).json(newbook)
})

app.listen(PORT, () => {
    console.log("Server runs")
})