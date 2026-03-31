import express from "express";
import cors from "cors";
import router from "./routes/main.route.js";
import connectDB from "./lib/db.js";
const app = express();

const PORT = 8000;

// Enable CORS
app.use(cors());

// Data understanding Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect Database
connectDB();

// Routes
app.use("/pages", router);

app.get("/", (req, res) => {
  res.send("Welcome to Landing Page..");
});

app.listen(PORT, () => {
  console.log(`Server is Running at http://localhost:${PORT}`);
});
