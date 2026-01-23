import express from "express";
import db from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("."));

app.get("/api/products", (_req, res) => {
  const products = db
    .prepare("SELECT id, slug, name, category, summary, tests, popularity FROM products ORDER BY popularity ASC")
    .all();
  res.json(products);
});

app.get("/api/products/:slug", (req, res) => {
  const product = db
    .prepare("SELECT id, slug, name, category, summary, tests, popularity FROM products WHERE slug = ?")
    .get(req.params.slug);
  if (!product) {
    res.status(404).json({ error: "Product not found." });
    return;
  }
  res.json(product);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body ?? {};
  if (!name || !email || !message) {
    res.status(400).json({ error: "Name, email, and message are required." });
    return;
  }
  db.prepare("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)").run(name, email, message);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
