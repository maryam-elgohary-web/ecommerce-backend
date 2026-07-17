# eCommerce API

A production-ready RESTful API for an eCommerce platform built with Node.js, Express, and MongoDB. This API provides endpoints for managing products and shopping carts with clean architecture, proper error handling, and scalable design.

## Features

- **Clean Layered Architecture**: Routes → Controllers → Services → Models
- **RESTful API Design**: Standard HTTP methods and status codes
- **Database Integration**: MongoDB with Mongoose ODM
- **Error Handling**: Centralized error handling with custom error classes
- **Data Validation**: Mongoose schema validation and request validation
- **Database Seeding**: Seed script for initial product data
- **Environment Configuration**: Secure environment variable management

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management
- **nodemon** - Development tool for auto-restart

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd E-commerce api
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure your `.env` file:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ecommerce
NODE_ENV=development
```

5. Start MongoDB (ensure MongoDB Community Server is running locally)

6. Seed the database with sample products:
```bash
npm run seed
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/ecommerce` |
| `NODE_ENV` | Environment mode | `development` |

## Run Commands

### Development
```bash
npm run dev
```
Starts the server with nodemon for auto-restart on file changes.

### Production
```bash
npm start
```
Starts the server with Node.js.

### Database Seeding
```bash
npm run seed
```
Clears existing product data and inserts sample products.

## API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products` | Get all products |
| `POST` | `/api/products` | Create a new product |
| `GET` | `/api/products/:id` | Get a product by ID |
| `PUT` | `/api/products/:id` | Update a product by ID |
| `DELETE` | `/api/products/:id` | Delete a product by ID |

### Carts

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/carts` | Create a new cart |
| `GET` | `/api/carts/:id` | Get cart by ID (with populated products) |
| `POST` | `/api/carts/:id/items` | Add item to cart |

## API Examples

### Create Product
```bash
POST /api/products
Content-Type: application/json

{
  "name": "Wireless Headphones",
  "description": "High-quality wireless headphones",
  "price": 149.99,
  "category": "electronics",
  "image": "https://example.com/headphones.jpg"
}
```

### Get All Products
```bash
GET /api/products
```

### Create Cart
```bash
POST /api/carts
Content-Type: application/json

{
  "items": []
}
```

### Add Item to Cart
```bash
POST /api/carts/:cartId/items
Content-Type: application/json

{
  "product": "productId",
  "quantity": 2
}
```

## Project Structure

```
E-commerce api/
├── config/
│   └── env.js              # Environment configuration
├── controllers/
│   ├── cartController.js   # Cart request handlers
│   └── productController.js # Product request handlers
├── db/
│   └── db.js               # MongoDB connection
├── middleware/
│   └── errorHandler.js     # Centralized error handling
├── models/
│   ├── cart.js            # Cart Mongoose schema
│   └── product.js         # Product Mongoose schema
├── routes/
│   ├── cartRoutes.js      # Cart route definitions
│   └── productRoutes.js   # Product route definitions
├── services/
│   ├── cartService.js     # Cart business logic
│   └── productService.js  # Product business logic
├── seedData/
│   └── products.js        # Sample product data
├── utils/
│   └── errors.js          # Custom error classes
├── seed.js                # Database seeding script
├── app.js                 # Express app configuration
├── server.js              # Server entry point
├── package.json
├── .env
└── README.md
```

## Error Handling

The API uses centralized error handling with consistent JSON responses:

```json
{
  "success": false,
  "error": "Error message",
  "stack": "Error stack trace (development only)"
}
```

### Common Error Codes

- `400` - Bad Request (validation errors, invalid IDs)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error (unexpected errors)

## Development Notes

- The API follows REST best practices with proper HTTP methods and status codes
- Controllers are thin and delegate business logic to services
- All database operations use async/await for proper error handling
- MongoDB connection is established before server startup
- Environment variables are used for sensitive configuration

## License

ISC
