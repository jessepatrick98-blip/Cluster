import mongoose from "mongoose";

const populationSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [0, "Age cannot be negative"],
  },
  gender: {
    type: String,
    required: [true, "Gender is required"],
    trim: true,
  },
  country: {
    type: String,
    required: [true, "Country is required"],
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Population = mongoose.model("Population", populationSchema);




// const populationCounterSchema = new mongoose.Schema({
//   _id: {
//     type: String,
//   },
//   sequence: {
//     type: Number,
//     default: 0,
//   },
// });

// export const PopulationCounter = mongoose.model(
//   "PopulationCounter",
//   populationCounterSchema,
// );