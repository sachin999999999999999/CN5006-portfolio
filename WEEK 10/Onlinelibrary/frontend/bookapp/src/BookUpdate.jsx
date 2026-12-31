import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function BookUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/getbook/" + id)
      .then((res) => setBook(res.data))
      .catch(() => setError("Could not load this book"));
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/updatebook/" + id, book)
      .then(() => {
        alert("Book updated successfully");
        navigate("/DisplayBooks");
      })
      .catch(() => alert("Could not update the book"));
  };

  if (error) return <p>{error}</p>;
  if (!book) return <p>Loading...</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h3>Update Book</h3>

      <label>Book Title</label>
      <input className="form-control mb-3" name="booktitle" value={book.booktitle || ""} onChange={handleChange} required />

      <label>Author</label>
      <input className="form-control mb-3" name="author" value={book.author || ""} onChange={handleChange} required />

      <label>Topic</label>
      <select className="form-control mb-3" name="Topic" value={book.Topic || ""} onChange={handleChange}>
        <option>Computer Science</option>
        <option>Programming</option>
        <option>Data Science</option>
        <option>AI</option>
        <option>Engineering</option>
      </select>

      <label>Format</label>
      <select className="form-control mb-3" name="formate" value={book.formate || ""} onChange={handleChange}>
        <option>Hard Copy</option>
        <option>Electronic Copy</option>
      </select>

      <label>Publication Year</label>
      <input className="form-control mb-3" type="number" min="1980" max="2026" name="PubYear" value={book.PubYear || ""} onChange={handleChange} required />

      <button className="btn btn-primary" type="submit">Update this book</button>
    </form>
  );
}