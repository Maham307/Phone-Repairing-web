import express from "express";
import cors from "cors";
import path from "path";
import { connectDB } from "./config/db.js";
import phoneRouter from "./routes/phoneroute.js";
import userRouter from "./routes/userroute.js";
import "dotenv/config";
import cartRouter from "./routes/cartroute.js";
import orderRouter from "./routes/orderroute.js";

const app = express();
const port = 4000;

// Middleware
app.use(express.json());
app.use(cors());

// DB connection
connectDB();

// ✅ Use absolute path for uploads

app.use("/image", express.static("uploads"));
app.use("/api/phone", phoneRouter);
app.use("/api/user", userRouter);

app.use("/api/cart",cartRouter)
app.use("/api/order", orderRouter)

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`);
});
