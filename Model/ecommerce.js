import mongoose from "mongoose"

const productItem = new mongoose.Schema({
    name: {
        type: String,
        required: [true,  "Name is required"],
    },
    price: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: [true, "Description is required"],
    },

    category: {
        type: String,
        required: [true, "Category is required"],
        enum: ["Electronics", "Clothing", "Books", "Home", "Beauty", "Sports", "Toys"],
    }

})

export const Item = mongoose.model("Item", productItem);