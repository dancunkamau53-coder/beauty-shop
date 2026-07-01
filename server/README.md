# Beauty Shop Server

Node.js/Express backend API for the Beauty Shop booking and e-commerce platform.

## Getting Started

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- npm or yarn

### Installation
```bash
npm install
```

### Environment Setup
Create a `.env` file:
```
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://user:password@localhost:5432/beauty_shop"
JWT_SECRET=your-secret-key
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Database Setup
```bash
# Run migrations
npx prisma migrate dev

# Seed database (optional)
npm run seed

# View database
npx prisma studio
```

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## Project Structure

- `controllers/` - Business logic for each resource
- `routes/` - API endpoint definitions
- `middleware/` - Authentication, upload, error handling
- `config/` - Database and service configurations
- `utils/` - Helper functions
- `prisma/` - Database schema and migrations

## API Endpoints

All endpoints are prefixed with `/api/`

### Auth
- `POST /auth/register` - Register user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Services
- `GET /services` - List services
- `POST /services` - Create service (Admin)
- `GET /services/:id` - Get service
- `PUT /services/:id` - Update service (Admin)
- `DELETE /services/:id` - Delete service (Admin)

### Products
- `GET /products` - List products
- `POST /products` - Create product (Admin)
- `GET /products/:id` - Get product
- `PUT /products/:id` - Update product (Admin)
- `DELETE /products/:id` - Delete product (Admin)

### Bookings
- `GET /bookings` - List bookings
- `POST /bookings` - Create booking
- `GET /bookings/:id` - Get booking
- `PUT /bookings/:id` - Update booking
- `DELETE /bookings/:id` - Cancel booking

### Orders
- `GET /orders` - List orders
- `POST /orders` - Create order
- `GET /orders/:id` - Get order
- `PUT /orders/:id` - Update order status

### Admin
- `GET /admin/dashboard` - Dashboard stats
- `GET /admin/users` - Manage users
- `GET /admin/orders` - Manage orders

## Authentication

- Uses JWT (JSON Web Tokens)
- Include token in Authorization header: `Authorization: Bearer <token>`
- Tokens expire in 7 days

## Database Models

- User
- Admin
- Service, ServiceCategory
- Product
- Booking
- Order, OrderItem
- Payment
- Employee
- Review
- Notification
- Message
- Coupon
- Address
- Inventory
- ActivityLog
- Settings

## Features Implemented

- [x] User authentication with JWT
- [x] Service management
- [x] Product management
- [x] Booking system
- [x] Order management
- [x] User management
- [x] Error handling
- [ ] Payment processing (in progress)
- [ ] File upload with Cloudinary
- [ ] Admin analytics
- [ ] Notifications

## Learn More

- [Express Documentation](https://expressjs.com)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
