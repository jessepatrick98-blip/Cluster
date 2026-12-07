
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import studentRoute from "./Routes/studentRoute.js";
import ecommerceRoute from "./Routes/ecommerceRoute.js";
import transactionRoute from "./Routes/transactionRoute.js";
import populationRoute from "./Routes/populationRoute.js";
import productRoute from "./Routes/productRoutes.js";

dotenv.config();

await connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", studentRoute);
app.use("/api", ecommerceRoute);
app.use("/api", transactionRoute);
app.use("/api", populationRoute);
app.use("/api/products", productRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});