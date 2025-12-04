# 🎬 CinemaLog API

REST API for CinemaLog mobile application - Movies catalog management system.

## 🚀 Technologies

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

## 📡 Base URL

- **Local:** `http://localhost:3000`
- **Production:** `https://your-app.railway.app` (will be updated after deployment)

## 🔗 Endpoints

### Movies

| Method | Endpoint          | Description      | Body |
| ------ | ----------------- | ---------------- | ---- |
| GET    | `/api/movies`     | Get all movies   | -    |
| GET    | `/api/movies/:id` | Get movie by ID  | -    |
| POST   | `/api/movies`     | Create new movie | JSON |
| PUT    | `/api/movies/:id` | Update movie     | JSON |
| DELETE | `/api/movies/:id` | Delete movie     | -    |

## 📋 JSON Format

### Movie Object

```json
{
  "title": "The Matrix",
  "year": 1999,
  "genre": "Science Fiction",
  "director": "Wachowski",
  "rating": 4.8,
  "synopsis": "A computer hacker learns from mysterious rebels...",
  "posterUrl": "https://example.com/poster.jpg"
}
```

### Response Format

**Success (GET):**

```json
{
  "_id": "67508a1c3b2e9f001a4d5e7f",
  "title": "The Matrix",
  "year": 1999,
  "genre": "Science Fiction",
  "director": "Wachowski",
  "rating": 4.8,
  "synopsis": "A computer hacker learns...",
  "posterUrl": "https://example.com/poster.jpg",
  "createdAt": "2025-12-04T10:30:00.000Z",
  "updatedAt": "2025-12-04T10:30:00.000Z",
  "__v": 0
}
```

**Success (DELETE):**

```json
{
  "message": "Movie deleted successfully"
}
```

**Error:**

```json
{
  "message": "Error description"
}
```

## 🧪 Testing with Postman

### 1. GET all movies

```
GET http://localhost:3000/api/movies
```

### 2. GET movie by ID

```
GET http://localhost:3000/api/movies/67508a1c3b2e9f001a4d5e7f
```

### 3. POST create movie

```
POST http://localhost:3000/api/movies
Content-Type: application/json

{
  "title": "Inception",
  "year": 2010,
  "genre": "Science Fiction",
  "director": "Christopher Nolan",
  "rating": 4.9,
  "synopsis": "A thief who steals corporate secrets...",
  "posterUrl": "https://example.com/inception.jpg"
}
```

### 4. PUT update movie

```
PUT http://localhost:3000/api/movies/67508a1c3b2e9f001a4d5e7f
Content-Type: application/json

{
  "rating": 5.0,
  "synopsis": "Updated synopsis"
}
```

### 5. DELETE movie

```
DELETE http://localhost:3000/api/movies/67508a1c3b2e9f001a4d5e7f
```

## 🔧 Installation & Setup

### Prerequisites

- Node.js v18+ installed
- MongoDB installed locally or MongoDB Atlas account

### Local Development

1. Clone repository:

```bash
git clone <repository-url>
cd CinemaLog-API-3
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/cinemalog
```

4. Start server:

```bash
npm run dev
```

5. Server running at: `http://localhost:3000`

## 📦 Project Structure

```
CinemaLog-API-3/
├── models/
│   └── Movie.js          # Movie schema
├── routes/
│   └── movies.js         # CRUD routes
├── .env                  # Environment variables
├── .gitignore           # Git ignore rules
├── package.json         # Dependencies
├── README.md            # Documentation
└── server.js            # Main server file
```

## 👨‍💻 Author

**Carlos Arias**  
Desarrollo de Aplicaciones Móviles - UTN  
Profesor: Ever Barahona (ebarahona@utn.ac.cr)

## 📄 License

ISC
