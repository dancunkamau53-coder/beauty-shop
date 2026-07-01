const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Elyon Beauty API is running smoothly...");
});

app.get("/api/products", (req, res) => {
  const products = [
    {
      id: "1",
      name: "Lipstick",
      price: 500,
      image: "https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg"
    },
    {
      id: "2",
      name: "Face Cream",
      price: 800,
      image: "https://images.pexels.com/photos/6621337/pexels-photo-6621337.jpeg"
    },
    {
      id: "3",
      name: "Perfume",
      price: 1200,
      image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg"
    }
  ];

  res.json(products);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});