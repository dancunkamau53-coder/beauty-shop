const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
require("dotenv").config();

const app = express();
const prisma = new PrismaClient();

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

app.use(cors());
app.use(express.json());

/* HOME ROUTE */
app.get("/", (req, res) => {
  res.send("Elyon Beauty API is running smoothly 💄");
});

/* 🔥 REAL DATABASE PRODUCTS API */
app.get("/api/products", async (req, res) => {
  try {
    const { search, category } = req.query;
    const where = {};

    if (search) {
      where.name = {
        contains: search,
        mode: "insensitive",
      };
    }

    if (category) {
      where.category = category;
    }

    const products = await prisma.product.findMany({ where });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ➕ ADD PRODUCT TO DATABASE */
app.post("/api/products", async (req, res) => {
  try {
    const { name, price, image, category } = req.body;

    const newProduct = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        image,
        category,
      },
    });

    res.json(newProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* 👤 REGISTER USER */
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, phone, password } = req.body;

    if (!name || !phone || !password) {
      return res
        .status(400)
        .json({ error: "Name, phone, and password are required." });
    }

    const existingUser = await prisma.user.findUnique({
      where: { phone },
    });

    if (existingUser) {
      return res.status(400).json({ error: "User already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        phone,
        password: passwordHash,
      },
    });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      user: { id: user.id, name: user.name, phone: user.phone },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* 👤 LOGIN USER */
app.post("/api/auth/login", async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res
        .status(400)
        .json({ error: "Phone and password are required." });
    }

    const user = await prisma.user.findUnique({
      where: { phone },
    });

    if (!user || !user.password) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      user: { id: user.id, name: user.name, phone: user.phone },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* 👤 CURRENT USER */
app.get("/api/me", authenticate, async (req, res) => {
  const { id, name, phone } = req.user;
  res.json({ id, name, phone });
});

/* 👤 CREATE USER */
app.post("/api/users", async (req, res) => {
  try {
    const { name, phone, password } = req.body;
    let passwordHash;

    if (password) {
      passwordHash = await bcrypt.hash(password, 10);
    }

    const user = await prisma.user.create({
      data: {
        name,
        phone,
        ...(passwordHash ? { password: passwordHash } : {}),
      },
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* 🛒 CREATE ORDER */
app.post("/api/orders", authenticate, async (req, res) => {
  try {
    const { productId, quantity = 1, total } = req.body;

    const order = await prisma.order.create({
      data: {
        userId: req.user.id,
        productId,
        quantity: Number(quantity),
        total: Number(total),
      },
    });

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* 📦 GET CURRENT USER ORDERS */
app.get("/api/orders", authenticate, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});