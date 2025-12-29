let cities = [
  {
    id: 1,
    name: "New York",
    country: "USA",
    population: 8336817,
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: 2,
    name: "London",
    country: "UK",
    population: 8982000,
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: 3,
    name: "Tokyo",
    country: "Japan",
    population: 13929286,
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: 4,
    name: "Paris",
    country: "France",
    population: 2161000,
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: 5,
    name: "Sydney",
    country: "Australia",
    population: 5312000,
    createdAt: "2024-01-01T00:00:00.000Z",
  },
];

let nextId = 6;

const getAllCities = () => cities;

const getCityById = (id) => cities.find((c) => c.id === id);

const createCity = (cityData) => {
  const newCity = {
    id: nextId++,
    ...cityData,
    createdAt: new Date().toISOString(),
  };
  cities.push(newCity);
  return newCity;
};

const updateCity = (id, cityData) => {
  const cityIndex = cities.findIndex((c) => c.id === id);
  if (cityIndex === -1) return null;

  cities[cityIndex] = {
    ...cities[cityIndex],
    ...cityData,
    updatedAt: new Date().toISOString(),
  };
  return cities[cityIndex];
};

const deleteCity = (id) => {
  const cityIndex = cities.findIndex((c) => c.id === id);
  if (cityIndex === -1) return null;

  return cities.splice(cityIndex, 1)[0];
};

module.exports = {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity,
};
