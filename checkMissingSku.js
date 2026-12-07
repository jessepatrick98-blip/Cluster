
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

try {
  await mongoose.connect(process.env.MONGO_URI);

  const products = await mongoose.connection
    .collection("products")
    .find({
      $or: [
        { sku: null },
        { sku: { $exists: false } }
      ]
    })
    .project({ name: 1, sku: 1, category: 1 })
    .toArray();

  console.log("PRODUCTS WITHOUT SKU:");
  console.log(products);
  console.log("TOTAL:", products.length);

} catch (error) {
  console.error(error);
} finally {
  await mongoose.disconnect();
}
