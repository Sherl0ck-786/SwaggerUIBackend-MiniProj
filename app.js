const express = require('express');
const swaggerUi = require('swagger-ui-express');
const openApiDocument = require('./openapi.json');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));

const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin' },
  { id: 2, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann' },
];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', docs: '/docs' });
});

app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json(book);
});

app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      message: 'title and author are required',
    });
  }

  const nextBook = {
    id: books.length + 1,
    title,
    author,
  };

  books.push(nextBook);

  res.status(201).json(nextBook);
});

app.listen(port, () => {
  console.log(`Swagger demo API running on http://localhost:${port}`);
  console.log(`Swagger UI available at http://localhost:${port}/docs`);
});
