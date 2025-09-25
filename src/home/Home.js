import React, { useState } from "react"
import Header from "../Component/Header";
import SearchJobs from "../Component/Searchbar";
//import Resuly from "../Component/Resuly"

export default function Homepage() {
  const [searchTerm, setSearchTerm] = useState("");  
  const [books, setBooks] = useState([]);           
  const [error, setError] = useState("");          

  const searchBooks = async () => {
    if (!searchTerm) {
      setError("Please enter a book title");
      setBooks([]);
      return;
    }

    try {
  const res = await fetch(`https://openlibrary.org/search.json?title={bookTitle}`);
  const data = await res.json();
  
  const results = data?.docs?.slice(0, 10) || [];
  setBooks(results);
  setError(results.length ? "" : "No books found");
} catch {
  setError("Something went wrong!");
  setBooks([]);
}
  }

  return (
    <div>
      <Header />
      <SearchJobs searchTerm={searchTerm}  setSearchTerm={setSearchTerm} searchBooks={searchBooks} error={error} books={books}          />
    </div>
  );
}