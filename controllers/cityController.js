const {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity,
} = require("../data/cityData");

const getAll = (req, res) => {
  res.json(getAllCities());
};

const getById = (req, res) => {
  const id = parseInt(req.params.id);
  const city = getCityById(id);

  if (!city) {
    return res.status(404).json({ error: "City not found" });
  }

  res.json(city);
};

const create = (req, res) => {
  const { name, country, population } = req.body;

  // Basic validation
  if (!name || !country) {
    return res.status(400).json({ error: "Name and country are required" });
  }

  const newCity = createCity({
    name,
    country,
    population: population || null,
  });

  res.status(201).json(newCity);
};

const update = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, country, population } = req.body;

  const updateData = {};
  if (name !== undefined) updateData.name = name;
  if (country !== undefined) updateData.country = country;
  if (population !== undefined) updateData.population = population;

  const updatedCity = updateCity(id, updateData);

  if (!updatedCity) {
    return res.status(404).json({ error: "City not found" });
  }

  res.json(updatedCity);
};

const remove = (req, res) => {
  const id = parseInt(req.params.id);
  const deletedCity = deleteCity(id);

  if (!deletedCity) {
    return res.status(404).json({ error: "City not found" });
  }

  res.json({ message: "City deleted successfully", city: deletedCity });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
