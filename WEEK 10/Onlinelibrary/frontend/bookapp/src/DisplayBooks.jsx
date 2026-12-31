import { useState, useEffect } from "react";
import axios from "axios";
import DisplayData from "./DisplayData";

export default function DisplayBooks() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/allbooks")
      .then((res) => setBooks(res.data))
      .catch(() => setError("Could not load the books"));
  }, []);

  return (
    <div>
      <h3>All Books</h3>
      {error ? <p>{error}</p> : <DisplayData books={books} />}
    </div>
  );
}