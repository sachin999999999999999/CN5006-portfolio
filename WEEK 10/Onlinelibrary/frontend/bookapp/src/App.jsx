import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import AddBook from "./AddBook";
import BookUpdate from "./BookUpdate";
import DeleteBook from "./Delete_Book";
import DisplayBooks from "./DisplayBooks";

export default function App() {
  return (
    <BrowserRouter>
      <div className="container text-start">
        <h2 className="text-center my-4">Online Book Library</h2>
        <nav className="bg-success p-3 mb-4">
          <Link to="/" className="text-white me-4">Add a Book</Link>
          <Link to="/DisplayBooks" className="text-white">Display All Books</Link>
        </nav>
        <Routes>
          <Route path="/" element={<AddBook />} />
          <Route path="/DisplayBooks" element={<DisplayBooks />} />
          <Route path="/edit/:id" element={<BookUpdate />} />
          <Route path="/delete/:id" element={<DeleteBook />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}