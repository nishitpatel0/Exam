const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
    {
        id : 1,
        bookName : "Clean Code",
        authorName : "Robert C. Martin",
        publication : "Prentice Hall"
    },
    {
    id: 2,
    bookName: "The Pragmatic Programmer",
    authorName: "Andrew Hunt, David Thomas",
    publication: "Addison-Wesley"
  }
];

let nextId = 3;

// 1. GET /books - Retrieve all book records
app.get('/books',(req,res)=>{
    res.status(200).json({
        success: true,
        count: books.length,
        data: books
    });
});

// 2. POST /books - Add a new book record
app.post('/books',(req,res)=>{
    const {bookName, authorName, publication} = req.body;

    if(!bookName || !authorName || !publication){
        return res.status(400).json({
            success: false,
            message: 'All fields are required.'
        });
    }
    const newBook = {
        id: nextId++,
        bookName,
        authorName,
        publication
    };
    books.push(newBook);

    res.status(201).json({
        success: true,
        message: "Book added successfuly.",
        data: newBook
    });
});

// 3. PUT /books/:id - Update an existing book record by ID
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const bookIndex = books.findIndex((b) => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found.`
    });
  }

  const { bookName, authorName, publication } = req.body;

  if (!bookName && !authorName && !publication) {
    return res.status(400).json({
      success: false,
      message: 'Provide at least one field (bookName, authorName, publication) to update.'
    });
  }

  // Update only provided fields while preserving existing values
  books[bookIndex] = {
    ...books[bookIndex],
    bookName: bookName || books[bookIndex].bookName,
    authorName: authorName || books[bookIndex].authorName,
    publication: publication || books[bookIndex].publication
  };

  res.status(200).json({
    success: true,
    message: 'Book updated successfully.',
    data: books[bookIndex]
  });
});

// 4. DELETE /books/:id - Delete a book record by ID
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const bookIndex = books.findIndex((b) => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found.`
    });
  }

  const deletedBook = books.splice(bookIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: 'Book deleted successfully.',
    data: deletedBook
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});