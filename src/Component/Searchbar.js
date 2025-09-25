import React, { useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { TextField, Button, Typography, Card, CardContent, CardMedia, CardActionArea, CircularProgress } from "@mui/material";

export default function BookFinder() {
  const theme = useTheme(); 
  const matches = useMediaQuery(theme.breakpoints.down("sm")); 

  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchBooks = async () => {
    if (!search) {
      setError("Please enter a book title");
      setBooks([]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${search}`);
      const data = await res.json();

      if (data.docs.length === 0) {
        setError("No books found");
        setBooks([]);
      } else {
        setBooks(data.docs.slice(0, 10));
        setError("");
      }
    } catch (err) {
      setError("Something went wrong!");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "20px" }}>
      <TextField
        label="Enter book title"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && searchBooks()}
        style={{ marginBottom: "10px", width: "300px" }}
      />

      <Button
        variant="contained"
        color="primary"
        onClick={searchBooks}
        style={{ marginBottom: "20px" }}
      >
        Search
      </Button>

      {loading && <CircularProgress size={24} style={{ marginBottom: "10px" }} />}
      {error && <Typography color="error" style={{ marginBottom: "10px" }}>{error}</Typography>}

      <div
  style={{
    display: "grid",
    gridTemplateColumns: matches 
      ? "repeat(1, 1fr)"    
      : "repeat(3, 1fr)",   
    gap: "20px",
    width: "100%", 
    marginTop:20,
    maxWidth: "1200px",
  }}
>
  
        {books.map((book) => (
<Card key={book.key} sx={{
      transition: "transform 0.2s, box-shadow 0.2s", borderRadius:7,
      "&:hover": { transform: "scale(1.02)", boxShadow: 6,  borderRadius:7},
    }}>

            <CardActionArea>
              {book.cover_i ? (
                <CardMedia component="img" height="250" image={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}  alt={book.title || "No Title"}
                />
              ) : (
                <div style={{
                  height: 250,
                  width: "100%",
                  backgroundColor: "#grey",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}>
                  No Image
                </div>
              )}

              <CardContent>
                <Typography variant="h6">{book.title || "No Title"}</Typography>
                <Typography variant="body2" color="textSecondary">
                  {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  First published: {book.first_publish_year || "N/A"}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </div>
    </div>
  );
}
