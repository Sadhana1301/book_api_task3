const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
let books = [
    { id: 1, title: "Wings of Fire", author: "A.P.J. Abdul Kalam" },
    { id: 2, title: "Gitanjali", author: "Rabindranath Tagore" }
];

app.get('/books', (req, res) => {
    res.json(books);
});

app.post('/books', (req, res) => {
    const newBook = req.body;
    newBook.id = books.length + 1;
    books.push(newBook);
    res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(book => book.id === id);
    if (index !== -1) {
        books[index] = { ...books[index], ...req.body };
        res.json(books[index]);
    } else {
        res.status(404).json({ message: "Book not found" });
    }
});

app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(book => book.id === id);
    if (index !== -1) {
        const deletedBook = books.splice(index, 1);
        res.json({ message: "Book deleted", book: deletedBook[0] });
    } else {
        res.status(404).json({ message: "Book not found" });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
