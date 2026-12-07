
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

try {
  await mongoose.connect(process.env.MONGO_URI);

  const products = mongoose.connection.collection("products");

  await products.updateOne(
    { name: "Iphone 18 pro" },
    { $set: { sku: "TECH-001" } }
  );

  await products.updateOne(
    { name: "NVIDIA LAPTOP" },
    { $set: { sku: "CLO-001" } }
  );

  console.log("Missing SKUs updated successfully.");
} catch (error) {
  console.error(error);
} finally {
  await mongoose.disconnect();
}
