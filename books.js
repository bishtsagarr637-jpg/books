const express = require('express');
const app = express();
app.use(express.json());

const books = [
  
];

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

app.get('/books', (req, res) => {
  res.json(books);
});


app.post('/books', (req, res) => {
  const { id, title, author } = req.body;
  books.push({ id, title, author });
  res.status(201).json({ message: 'Book added', book: { id, title, author } });
});


app.put('/books/:id', (req, res) => {
  const { id } = req.params;
  const { title, author } = req.body;
  const book = books.find(b => b.id == id);
  if (book) {
    book.title = title;
    book.author = author;
    res.json({ message: 'Book updated', book });
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});


app.delete('/books/:id', (req, res) => {
  const { id } = req.params;
  const index = books.findIndex(b => b.id == id);
  if (index !== -1) {
    books.splice(index, 1);
    res.json({ message: 'Book deleted' });
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});
