const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const JSON_SERVER_URL = "http://localhost:3000/quotes";

// API route placeholder
app.get("/", (req, res) => {
  res.send("Printing Quotes API is running...");
});

// Extragem citatele
app.get("/api/quotes", async (req, res) => {
  try {
    const response = await fetch(JSON_SERVER_URL);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching quotes:", error);
    res.status(500).json({ error: "Failed to fetch quotes" });
  }
});

// Adauga un nou citat
app.post("/api/quotes", async (req, res) => {
  try {
    const response = await fetch(JSON_SERVER_URL);
    const quotes = await response.json();

    // generam un ID numeric (urmatorul numar disponibil)
    const newId = quotes.length > 0 ? Math.max(...quotes.map(q => Number(q.id))) + 1 : 1;

    const newQuote = { id: newId.toString(), ...req.body }; // convertim ID-ul in sir pentru a se potrivi cu formatul db.json

    // trimite la json-server
    const postResponse = await fetch(JSON_SERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newQuote),
    });

    const data = await postResponse.json();
    res.status(postResponse.status).json(data);
  } catch (error) {
    console.error("Error adding quote:", error);
    res.status(500).json({ error: "Failed to add quote" });
  }
});

// Actualizam un citat
app.put("/api/quotes/:id", async (req, res) => {
  try {
    const quoteId = req.params.id;

    // construiti obiectul actualizat, asigurandu-va ca `id` este prima cheie
    const updatedQuote = { id: quoteId, ...req.body };

    const response = await fetch(`${JSON_SERVER_URL}/${quoteId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedQuote),
    });

    const data = await response.json();

    // creati un nou obiect cu `id` ca prima cheie
    const reorderedData = { id: data.id, author: data.author, quote: data.quote };

    res.status(response.status).json(reorderedData);
  } catch (error) {
    console.error("Error updating quote:", error);
    res.status(500).json({ error: "Failed to update quote" });
  }
});

// Stergem un citat
app.delete("/api/quotes/:id", async (req, res) => {
  try {
    const response = await fetch(`${JSON_SERVER_URL}/${req.params.id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      res.status(200).json({ message: "Quote deleted" });
    } else {
      res.status(response.status).json({ error: "Failed to delete quote" });
    }
  } catch (error) {
    console.error("Error deleting quote:", error);
    res.status(500).json({ error: "Failed to delete quote" });
  }
});

//  Pornim serverul
const port = 5000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));

// Verificam repornirea automata a serverului
console.log("Server restarted!");


// // Serve images statically
// app.use("/images", express.static(path.join(__dirname, "images")));

// // in-memory quotes data
// let quotes = [
//   { id: 1, author: "Socrates", quote: "The only true wisdom is in knowing you know nothing." },
//   { id: 2, author: "Albert Einstein", quote: "Life is like riding a bicycle. To keep your balance you must keep moving." }
// ];



// // Routes for CRUD operations

// // GET: Fetch all quotes
// app.get("/api/quotes", (req, res) => {
//   res.status(200).json(quotes);
// });

// // POST: Add a new quote
// app.post("/api/quotes", (req, res) => {
//   const { author, quote } = req.body;
//   const newQuote = {
//     id: quotes.length + 1,
//     author,
//     quote
//   };
//   quotes.push(newQuote);
//   res.status(201).json(newQuote);
// });

// // PUT: Update an existing quote by ID
// app.put("/api/quotes/:id", (req, res) => {
//   const { id } = req.params;
//   const { author, quote } = req.body;
  
//   const quoteIndex = quotes.findIndex(q => q.id == id);
//   if (quoteIndex !== -1) {
//     quotes[quoteIndex] = { id: parseInt(id), author, quote };
//     res.status(200).json(quotes[quoteIndex]);
//   } else {
//     res.status(404).json({ message: "Quote not found" });
//   }
// });

// // DELETE: Delete a quote by ID
// app.delete("/api/quotes/:id", (req, res) => {
//   const { id } = req.params;
//   const quoteIndex = quotes.findIndex(q => q.id == id);
//   if (quoteIndex !== -1) {
//     quotes.splice(quoteIndex, 1);
//     res.status(200).json({ message: "Quote deleted" });
//   } else {
//     res.status(404).json({ message: "Quote not found" });
//   }
// });
