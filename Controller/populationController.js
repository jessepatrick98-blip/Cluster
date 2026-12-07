import { Population } from "../model/population.js";
// import { PopulationCounter } from "../model/population.js";

// Return only the fields exposed by the population API.
const toPopulationResponse = (population) => ({
  id: population.id,
  name: population.name,
  age: population.age,
  gender: population.gender,
  country: population.country,
});

// Convert validation and type-casting failures into client errors; treat other failures as server errors.
const sendError = (res, error) => {
  const status = error.name === "ValidationError" || error.name === "CastError" ? 400 : 500;
  return res.status(status).json({ message: error.message });
};

export const getPopulation = async (req, res) => {
  try {
    // Build a MongoDB filter from the optional query parameters.
    const { id, name, age, country, gender } = req.query;
    const filters = {};

    if (id) {
      filters.id = Number(id);
      // Invalid numeric filters cannot match a record, so return an empty result.
      if (!Number.isFinite(filters.id)) {
        return res.status(200).json([]);
      }
    }
    if (name) filters.name = name;
    if (age) {
      filters.age = Number(age);
      // Avoid querying with an invalid age value.
      if (!Number.isFinite(filters.age)) {
        return res.status(200).json([]);
      }
    }
    if (country) filters.country = country;
    if (gender) filters.gender = gender;

    // Sort results consistently and use lean objects for a read-only response.
    const population = await Population.find(filters).sort({ id: 1 }).lean();
    return res.status(200).json(population.map(toPopulationResponse));
  } catch (error) {
    return sendError(res, error);
  }
};

export const createPopulation = async (req, res) => {
  try {
    // Read the submitted fields, allowing an empty body to be handled by model validation.
    const { name, age, gender, country } = req.body ?? {};
    // const latestPerson = await Population.findOne().sort({ id: -1 }).select("id").lean();
    // await PopulationCounter.findByIdAndUpdate(
    //   "population",
    //   { $max: { sequence: latestPerson?.id ?? 0 } },
    //   { upsert: true, setDefaultsOnInsert: true },
    // );
    // const counter = await PopulationCounter.findByIdAndUpdate(
    //   "population",
    //   { $inc: { sequence: 1 } },
    //   { new: true, upsert: true, setDefaultsOnInsert: true },
    // ).select("sequence").lean();
    // Persist the new record; the model supplies any defaults such as its identifier.
    const person = await Population.create({
      // id: counter.sequence,
      name,
      age,
      gender,
      country,
    });

    return res.status(201).json({
      message: "Population record created successfully",
      population: toPopulationResponse(person),
    });
  } catch (error) {
    return sendError(res, error);
  }
};

export const deletePopulation = async (req, res) => {
  try {
    // Delete by the numeric identifier provided in the request body.
    const person = await Population.findOneAndDelete({ id: Number(req.body?.id) });

    // A missing match means there was no record to delete.
    if (!person) {
      return res.status(404).json({ message: "Population record not found" });
    }

    return res.status(200).json({
      message: "Population record deleted successfully",
      population: toPopulationResponse(person),
    });
  } catch (error) {
    return sendError(res, error);
  }
};

export const updatePopulation = async (req, res) => {
  try {
    // Use the identifier to locate the record and apply the supplied fields.
    const { id, name, age, gender, country } = req.body ?? {};
    const person = await Population.findOneAndUpdate(
      { id: Number(id) },
      { name, age, gender, country },
      // Return the updated document and enforce schema validators on changed values.
      { new: true, runValidators: true },
    );

    // Report a not-found response when the identifier matches no record.
    if (!person) {
      return res.status(404).json({ message: "Population record not found" });
    }

    return res.status(200).json({
      message: "Population record updated successfully",
      population: toPopulationResponse(person),
    });
  } catch (error) {
    return sendError(res, error);
  }
};