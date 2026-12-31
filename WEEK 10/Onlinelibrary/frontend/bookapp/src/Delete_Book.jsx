import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleDelete = () => {
    axios.post("http://localhost:5000/deleteBook/" + id)
      .then(() => {
        alert("Book deleted");
        navigate("/DisplayBooks");
      })
      .catch(() => alert("Could not delete the book"));
  };

  return (
    <div>
      <h3>Delete Book</h3>
      <p>Are you sure you want to delete this book?</p>
      <button className="btn btn-danger me-2" onClick={handleDelete}>Yes, delete</button>
      <button className="btn btn-secondary" onClick={() => navigate("/DisplayBooks")}>Cancel</button>
    </div>
  );
}