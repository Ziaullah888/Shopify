const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
const cors = require("cors");
const productRoutes = require("./routes/productRoute");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Home Api running...");
});

// Routes
app.use("/api/products", productRoutes);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Something went wrong",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
