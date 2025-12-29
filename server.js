const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./src/routes/auth.routes");
const userRoutes = require("./src/routes/user.routes");
const ticketRoutes = require("./src/routes/ticket.routes");

const app = express();

app.use(cors({
  origin: true, //allows requests from any origin
  credentials: true
}));

//Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//For reading Cookies
app.use(cookieParser());

//Logging middleware(debugging)
app.use((req, res, next) => {
  console.log("METHOD:", req.method, "URL:", req.url);
  next();
});

//API routes
app.use("/api", authRoutes);
app.use("/api", userRoutes);
app.use("/api", ticketRoutes);

//Serve static frontend files
app.use(express.static(path.join(__dirname, "frontend")));

//Frontend routes
app.get("/", (req, res) => res.redirect("/login"));

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/html/login.html"));
});


app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/html/signup.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/html/dashboard.html"));
});

//Catch-all for unknown routes
app.use((req, res) => {
  res.status(404).send("Page not found");
});

//Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
