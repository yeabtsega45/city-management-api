# City Management API

A CRUD REST API for managing cities, with proper validation, error handling, and RESTful principles.

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### GET /cities

Get all cities.

**Response:**

```json
[
  {
    "id": 1,
    "name": "New York",
    "country": "USA",
    "population": 8336817,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### GET /cities/:id

Get a specific city by ID.

**Response:**

```json
{
  "id": 1,
  "name": "New York",
  "country": "USA",
  "population": 8336817,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### POST /cities

Create a new city.

**Request Body:**

```json
{
  "name": "London",
  "country": "UK",
  "population": 8982000
}
```

**Response:**

```json
{
  "id": 2,
  "name": "London",
  "country": "UK",
  "population": 8982000,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### PUT /cities/:id

Update an existing city.

**Request Body:**

```json
{
  "name": "New York City",
  "population": 8500000
}
```

**Response:**

```json
{
  "id": 1,
  "name": "New York City",
  "country": "USA",
  "population": 8500000,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T01:00:00.000Z"
}
```

### DELETE /cities/:id

Delete a city by ID.

**Response:**

```json
{
  "message": "City deleted successfully",
  "city": {
    "id": 1,
    "name": "New York",
    "country": "USA",
    "population": 8336817,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Error Responses

- **400 Bad Request**: Missing required fields (name or country)
- **404 Not Found**: City with the specified ID not found
