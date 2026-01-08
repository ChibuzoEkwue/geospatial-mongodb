# 📍 Location-Aware Ordering API (MongoDB Geospatial)

📖 **Blog Post:**  
[Building Location-Aware Apps with MongoDB](https://medium.com/@yourname/building-location-aware-apps-with-mongodb)

A Node.js + TypeScript backend project that demonstrates how to build **location-aware applications** using MongoDB geospatial data.

The API automatically routes orders to the **closest restaurant branch**, calculates distance in kilometers, and uses Google Maps as an **enhancement**, not a dependency.

---

## 🚀 Tech Stack

- Node.js
- TypeScript
- Express
- MongoDB
- Mongoose
- MongoDB Geospatial Indexes (`2dsphere`)
- Faker (for seeding)
- Dotenv

---

## 📂 Project Structure

```bash
src/
├─ app.ts
├─ routes/
│  └─ order.ts
├─ model/
│  ├─ restaurant.ts
│  ├─ branch.ts
│  └─ order.ts
├─ lib/
│  ├─ seed.ts
│  └─ db.ts
```

## ⚙️ Environment Variables

Create a .env file in the root directory:

```
MONGODB_URI=<your mongodb connection string>
```

## ▶️ Running the Project

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

Seed the database

```bash
npm run seed
```

## 📡 API Endpoints

#### 🧾 Orders

Create an order (auto-assign nearest branch)

**Request body**

```json
{
  "restaurantId": "copy directly from your DB",
  "name": "Chibuzo Ekwue",
  "items": [
    {
      "name": "Yam",
      "quantity": 3,
      "price": 4500
    }
  ]
}
```

**Response body**

```json
[
  {
    "customerLocation": {
      "type": "Point",
      "coordinates": [
        3.5284852397580835,
        6.455109049230629
      ]
    },
    "_id": "695f746923a2dbda1addacf6",
    "restaurantId": "695e69f6064b5292acc5c5a9",
    "branchId": "695e69f6064b5292acc5c5b3",
    "customerName": " Chibuzo Ekwue",
    "items": [
      {
        "name": "Yam",
        "quantity": 3,
        "price": 4500,
        "_id": "695f746923a2dbda1addacf7"
      }
    ],
    "status": "pending",
    "createdAt": "2026-01-08T09:10:01.215Z",
    "updatedAt": "2026-01-08T09:10:01.215Z",
    "__v": 0
  }
]
```
