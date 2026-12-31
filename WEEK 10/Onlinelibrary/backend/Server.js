const express = require("express");
const cors = require("cors");
const Books = require("./booksSchema");
const connectDB = require("./MongodbConnect");

const app = express();
app.use(cors());
app.use(express.json());

// Test page
app.get("/", (req, res) => {
  res.send("Library server is working");
});

// Get all books
app.get("/allbooks", async (req, res) => {
  try {
    res.json(await Books.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get one book
app.get("/getbook/:id", async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a book
app.post("/addbooks", async (req, res) => {
  try {
    await new Books(req.body).save();
    res.status(200).json({ books: "book added successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update a book
app.post("/updatebook/:id", async (req, res) => {
  try {
    const { booktitle, PubYear, author, Topic, formate } = req.body;
    const book = await Books.findByIdAndUpdate(
      req.params.id,
      { $set: { booktitle, PubYear, author, Topic, formate } },
      { returnDocument: "after", runValidators: true }
    );
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json({ message: "Book updated successfully", book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a book
app.post("/deleteBook/:id", async (req, res) => {
  try {
    const book = await Books.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.send("Book Deleted");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

connectDB().then(() => {
  app.listen(5000, () => console.log("Server running on port 5000"));
});