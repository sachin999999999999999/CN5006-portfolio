import { useState } from "react";
import axios from "axios";

const emptyBook = {
  booktitle: "",
  author: "",
  Topic: "Computer Science",
  formate: "Hard Copy",
  PubYear: 2000
};

export default function AddBook() {
  const [book, setBook] = useState(emptyBook);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/addbooks", book)
      .then(() => {
        alert("Book added successfully");
        setBook(emptyBook);
      })
      .catch(() => alert("Could not add the book"));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Book</h3>

      <label>Book Title</label>
      <input className="form-control mb-3" name="booktitle" value={book.booktitle} onChange={handleChange} required />

      <label>Author</label>
      <input className="form-control mb-3" name="author" value={book.author} onChange={handleChange} required />

      <label>Topic</label>
      <select className="form-control mb-3" name="Topic" value={book.Topic} onChange={handleChange}>
        <option>Computer Science</option>
        <option>Programming</option>
        <option>Data Science</option>
        <option>AI</option>
        <option>Engineering</option>
      </select>

      <label>Format</label>
      <select className="form-control mb-3" name="formate" value={book.formate} onChange={handleChange}>
        <option>Hard Copy</option>
        <option>Electronic Copy</option>
      </select>

      <label>Publication Year</label>
      <input className="form-control mb-3" type="number" min="1980" max="2026" name="PubYear" value={book.PubYear} onChange={handleChange} required />

      <button className="btn btn-primary" type="submit">Add this book</button>
    </form>
  );
}