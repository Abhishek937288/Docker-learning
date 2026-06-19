# Express MongoDB Backend

A modular Node.js backend using Express, MongoDB, Mongoose, ES modules, and dotenv.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Update `.env` with your MongoDB connection string if needed.

## API Routes

### Users

- `POST /api/users/register`
- `GET /api/users/:id`

Example user body:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "password": "secret123"
}
```

### Products

- `POST /api/products`
- `GET /api/products`

Example product body:

```json
{
  "name": "Keyboard",
  "description": "Mechanical keyboard",
  "price": 2499,
  "stock": 20
}
```

### Orders

- `POST /api/orders`
- `GET /api/orders/:id`

Example order body:

```json
{
  "user": "USER_ID",
  "items": [
    {
      "product": "PRODUCT_ID",
      "quantity": 2
    }
  ]
}
```
