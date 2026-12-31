import { useState, useEffect } from "react";

function EmployeeCount() {
  const [count, setCount] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/persons/count")
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((data) => setCount(data.totalDocuments))
      .catch(() => setError("Unable to load employee count"));
  }, []);

  return (
    <div>
      <h2>Total Employees</h2>
      {error ? <p>{error}</p> : <p>{count === null ? "Loading..." : count}</p>}
    </div>
  );
}

export default EmployeeCount;