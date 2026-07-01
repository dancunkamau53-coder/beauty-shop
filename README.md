# Beauty Shop - Full Stack Application

A modern beauty services booking and e-commerce platform built with React, Node.js/Express, PostgreSQL, and Prisma.

## Project Structure

```
beauty/
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── admin/       # Admin dashboard pages
│   │   ├── layouts/     # Layout components
│   │   ├── context/     # React Context
│   │   ├── hooks/       # Custom hooks
│   │   ├── services/    # API services
│   │   ├── api/         # API utilities
│   │   ├── utils/       # Helper utilities
│   │   ├── styles/      # Global styles
│   │   └── assets/      # Images, icons, logos
│   └── package.json
│
└── server/              # Node.js/Express backend
    ├── controllers/     # Business logic
    ├── routes/          # API routes
    ├── middleware/      # Express middleware
    ├── config/          # Configuration files
    ├── utils/           # Utility functions
    ├── uploads/         # File uploads
    ├── prisma/
    │   ├── schema.prisma
    │   └── migrations/
    ├── server.js        # Main server file
    └── package.json
```

## Features

### User Features
- User Authentication (Register, Login, JWT)
- Service Browsing and Booking
- Product Shopping & Checkout
- Payment Processing
- Order Tracking
- Profile Management
- Notifications
- Messaging

### Admin Features
- Dashboard with Analytics
- User Management
- Service Management
- Product Inventory Management
- Order & Booking Management
- Employee/Stylist Management
- Reports & Analytics
- Payment Tracking

### Technical Features
- Modern React with Hooks
- React Router for navigation
- Axios for API calls
- PostgreSQL database with Prisma ORM
- JWT authentication
- File upload handling
- Error handling middleware
- CORS support

## Getting Started

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- npm or yarn

### Installation

#### 1. Clone the repository
```bash
git clone <repository-url>
cd beauty
```

#### 2. Setup Backend
```bash
cd server

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Update .env with your database credentials and secrets

# Run database migrations
npx prisma migrate dev

# Seed database (optional)
npm run seed

# Start the server
npm run dev
```

#### 3. Setup Frontend
```bash
cd client

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Update .env with API URL if needed

# Start development server
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create service (Admin)
- `GET /api/services/:id` - Get service by ID
- `PUT /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product (Admin)
- `GET /api/products/:id` - Get product by ID
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order status

### Admin
- `GET /api/admin/dashboard` - Admin dashboard stats
- `GET /api/admin/users` - Manage users
- `GET /api/admin/orders` - Manage orders

## Development Build Order

1. **Authentication** - Login, registration, JWT
2. **Homepage** - Hero, services showcase, products
3. **Customer Dashboard** - User profile, bookings, orders
4. **Services Module** - Browse, book services
5. **Booking System** - Calendar, appointment booking
6. **Products & Shopping** - Cart, checkout flow
7. **Orders & Payments** - Payment gateway integration
8. **Admin Dashboard** - Analytics, management
9. **Reports & Analytics** - Advanced reporting
10. **Notifications** - Real-time notifications

## Database Schema

The application includes models for:
- Users, Admins
- Services, Products, Categories
- Bookings, Orders, OrderItems
- Payments, Reviews
- Employees/Stylists
- Notifications, Messages
- Inventory, Coupons
- Activity Logs, Settings

## Technology Stack

### Frontend
- React 19
- Vite
- React Router DOM
- Axios
- CSS/SCSS

### Backend
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT (jsonwebtoken)
- bcryptjs

## Environment Variables

### Server (.env)
```
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://user:password@localhost:5432/beauty_shop"
JWT_SECRET=your-secret-key
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000
```

## Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Create a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, please contact: support@beautyshop.com
