import React from "react";
import { TextField, Button, Typography, Card, CardContent, CardMedia, CardActionArea } from "@mui/material";

export default function SearchJobs({ searchTerm, setSearchTerm, searchBooks, error, books }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "20px" }}>
      
      <TextField
        label="Enter book title"
        variant="outlined"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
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

      {error && <Typography color="error">{error}</Typography>}

      {/* Books display */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {books.map((book) => (
          <Card key={book.key} sx={{ maxWidth: 345, margin: 2 }}>
            <CardActionArea>
              {book?.cover_i ? (
                <CardMedia
                  component="img"
                  height="250"
                  image={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title || "No Title"}
                />
              ) : (
                <div
                  style={{
                    height: 250,
                    width: "100%",
                    backgroundColor: "#eee",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  No Image
                </div>
              )}

              <CardContent>
                <Typography variant="h6">{book?.title || "No Title"}</Typography>
                <Typography variant="body2" color="textSecondary">
                  {book?.author_name ? book.author_name.join(", ") : "Unknown Author"}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  First published: {book?.first_publish_year || "N/A"}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </div>
    </div>
  );
}
