
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

try {
  await mongoose.connect(process.env.MONGO_URI);

  await mongoose.connection.collection("products").createIndex(
    { sku: 1 },
    { unique: true, name: "sku_unique" }
  );

  const indexes = await mongoose.connection
    .collection("products")
    .indexes();

  console.log("DATABASE INDEXES:");
  console.log(indexes);

} catch (error) {
  console.error("INDEX ERROR:", error.message);
} finally {
  await mongoose.disconnect();
}

