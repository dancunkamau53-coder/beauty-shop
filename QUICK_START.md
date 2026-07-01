# 🚀 Beauty Shop - Quick Start Guide

## Project Overview

A full-stack beauty services booking and e-commerce platform with:
- **Frontend**: React + Vite with modular components
- **Backend**: Node.js + Express with PostgreSQL + Prisma
- **Database**: PostgreSQL with comprehensive schema (18 models)
- **Features**: Authentication, Products, Cart, Orders, Admin Dashboard

## ✅ What's Ready

### Frontend (`client/`)
- ✅ Authentication (Login/Register)
- ✅ Product browsing with search & filters
- ✅ Shopping cart management
- ✅ Order history
- ✅ WhatsApp checkout integration
- ✅ Responsive design
- ✅ Component-based architecture

### Backend (`server/`)
- ✅ Express API server
- ✅ JWT authentication
- ✅ Complete database schema with Prisma
- ✅ Controllers for all resources
- ✅ Structured routing
- ✅ Error handling middleware
- ✅ File upload support

### Database (`server/prisma/`)
- ✅ 18 comprehensive models
- ✅ User authentication
- ✅ Products & Services
- ✅ Bookings & Orders
- ✅ Payments & Notifications
- ✅ Admin features

## 📦 Installation

### 1. Install All Dependencies
```bash
npm run install:all
```

Or separately:
```bash
cd server && npm install
cd ../client && npm install
```

### 2. Configure Environment Variables

**Server** (`server/.env`):
```bash
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://user:password@localhost:5432/beauty_shop"
JWT_SECRET=your-secret-key-change-this-in-production
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Client** (`client/.env`):
```bash
VITE_API_URL=http://localhost:5000
```

### 3. Setup Database

```bash
cd server

# Create migrations
npx prisma migrate dev

# View database UI
npx prisma studio

# Seed with sample data
npm run seed
```

### 4. Start Development

```bash
# From root directory - starts both client & server
npm run dev

# Or separately:
# Terminal 1: cd server && npm run dev
# Terminal 2: cd client && npm run dev
```

**Client**: http://localhost:3000
**Server**: http://localhost:5000

## 📁 File Structure

```
beauty/
├── client/                          (React Frontend)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header/              (Authentication UI)
│   │   │   ├── ProductGrid/         (Products + Search)
│   │   │   ├── Cart/                (Shopping Cart)
│   │   │   ├── OrderHistory/        (Order Display)
│   │   │   ├── Navbar/              (Navigation - stub)
│   │   │   ├── Footer/              (Footer - stub)
│   │   │   ├── Sidebar/             (Sidebar - stub)
│   │   │   ├── Cards/               (Card components)
│   │   │   ├── Forms/               (Form components)
│   │   │   ├── Buttons/             (Button components)
│   │   │   ├── Tables/              (Table components)
│   │   │   ├── Search/              (Search - stub)
│   │   │   ├── Notifications/       (Notifications - stub)
│   │   │   └── Loader/              (Loading - stub)
│   │   ├── pages/                   (Page components - stubs)
│   │   │   ├── Home/
│   │   │   ├── Login/
│   │   │   ├── Register/
│   │   │   ├── Dashboard/
│   │   │   ├── Services/
│   │   │   ├── Products/
│   │   │   ├── Booking/
│   │   │   ├── Checkout/
│   │   │   └── ... (more pages)
│   │   ├── admin/                   (Admin pages - stubs)
│   │   ├── layouts/                 (Layout wrappers)
│   │   ├── context/                 (React Context - auth stub)
│   │   ├── hooks/                   (Custom hooks - useAuth stub)
│   │   ├── services/                (API service functions)
│   │   ├── api/                     (API client configuration)
│   │   ├── utils/                   (Helper functions)
│   │   ├── App.jsx                  (Main app - WORKING)
│   │   ├── App.css                  (Main styles - WORKING)
│   │   └── main.jsx                 (Entry point)
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── server/                          (Node.js Backend)
│   ├── controllers/                 (Business logic)
│   │   ├── authController.js        (Auth - register/login)
│   │   ├── userController.js
│   │   ├── bookingController.js
│   │   ├── orderController.js
│   │   ├── serviceController.js
│   │   └── productController.js
│   ├── routes/                      (API endpoints)
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── bookings.js
│   │   ├── services.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── payments.js
│   │   ├── admin.js
│   │   └── notifications.js
│   ├── middleware/                  (Express middleware)
│   │   ├── auth.js                  (JWT verification)
│   │   ├── upload.js                (File upload)
│   │   └── errorHandler.js
│   ├── config/                      (Configuration)
│   │   └── env.js
│   ├── utils/                       (Helpers)
│   │   └── helpers.js
│   ├── prisma/                      (Database)
│   │   ├── schema.prisma            (Database schema)
│   │   ├── seed.js                  (Sample data)
│   │   └── migrations/
│   ├── server.js                    (Main entry point)
│   └── package.json
│
├── package.json                     (Root scripts)
├── .gitignore
├── README.md
└── SETUP_GUIDE.md
```

## 🎯 Currently Working Features

### ✅ Implemented & Tested
- User registration with phone number
- User login with JWT
- Product browsing
- Search and category filter
- Add to cart
- Cart management (add/remove)
- Checkout with WhatsApp integration
- Order history display
- Responsive mobile design

### 🔄 Next to Implement
1. Payment processing
2. Service bookings
3. Stylist/employee management
4. Admin dashboard
5. Analytics and reports
6. Email notifications
7. Real-time updates

## 🛣️ API Endpoints Ready

**Base URL**: `http://localhost:5000/api`

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Products
- `GET /products` - List products
- `POST /products` - Create product (admin)
- `GET /products/:id` - Get product by ID
- `PUT /products/:id` - Update product (admin)
- `DELETE /products/:id` - Delete product (admin)

### Services
- `GET /services` - List services
- `POST /services` - Create service (admin)
- `GET /services/:id` - Get service by ID
- `PUT /services/:id` - Update service (admin)
- `DELETE /services/:id` - Delete service (admin)

### Bookings
- `GET /bookings` - List bookings
- `POST /bookings` - Create booking
- `GET /bookings/:id` - Get booking by ID
- `PUT /bookings/:id` - Update booking
- `DELETE /bookings/:id` - Delete booking

### Orders
- `GET /orders` - Get user orders
- `POST /orders` - Create order
- `GET /orders/:id` - Get order by ID
- `PUT /orders/:id` - Update order status

## 🔑 Key Components

### Frontend Components

**Header.jsx** - Authentication panel
```jsx
<Header
  user={user}
  authMode={authMode}
  onAuthSubmit={handleAuthSubmit}
  onLogout={handleLogout}
/>
```

**ProductGrid.jsx** - Products display
```jsx
<ProductGrid
  products={products}
  categories={categories}
  onAddToCart={addToCart}
/>
```

**Cart.jsx** - Shopping cart
```jsx
<Cart
  items={cart}
  onRemove={removeItem}
  onCheckout={checkout}
/>
```

**OrderHistory.jsx** - User orders
```jsx
<OrderHistory orders={orders} />
```

## 🗄️ Database Models

### Core Models
- `User` - Customer accounts with auth
- `Admin` - Administrator accounts
- `Employee` - Stylists/beauticians
- `Service` - Beauty services
- `Product` - Products for sale
- `ServiceCategory` - Service categories

### Business Models
- `Booking` - Service bookings
- `Order` - Product orders
- `OrderItem` - Order line items
- `Payment` - Payment records
- `Review` - Customer reviews

### Support Models
- `Notification` - User notifications
- `Message` - Customer messages
- `Coupon` - Discount codes
- `Address` - Shipping addresses
- `Inventory` - Product inventory
- `ActivityLog` - System activity logs
- `Settings` - System settings

## 💻 Available Commands

### Root Scripts
```bash
npm run dev              # Start both client & server
npm run install:all     # Install all dependencies
npm run client:dev      # Start client only
npm run server:dev      # Start server only
npm run client:build    # Build client for production
```

### Server Scripts
```bash
npm run dev             # Dev server with nodemon
npm start               # Production server
npm run seed            # Seed database with sample data
```

### Client Scripts
```bash
npm run dev             # Dev server (Vite)
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Run ESLint
```

## 🧪 Testing the App

1. **Register a new user:**
   - Go to http://localhost:3000
   - Click "Register"
   - Enter: Name, Phone, Password
   - Click "Create account"

2. **Browse products:**
   - Search products by name
   - Filter by category
   - View product details

3. **Shopping:**
   - Click "Add to Cart" on products
   - See items in cart below
   - Calculate total price

4. **Checkout:**
   - Click "Checkout on WhatsApp 💬"
   - Redirects to WhatsApp with order summary
   - Send to number: +254717079788

5. **View orders:**
   - After logging in, scroll to "Order History"
   - See all previous orders
   - View order details

## 🚨 Troubleshooting

### Port Already in Use
```bash
# Change PORT in server/.env or vite.config.js
```

### Database Connection Error
```bash
# Check PostgreSQL is running
# Verify DATABASE_URL in server/.env
# Run: npx prisma migrate dev
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

### API Not Responding
```bash
# Check server is running on port 5000
# Check VITE_API_URL in client/.env
# Check backend logs for errors
```

## 📚 Documentation

- [Setup Guide](./SETUP_GUIDE.md) - Detailed setup instructions
- [Client README](./client/README.md) - Frontend documentation
- [Server README](./server/README.md) - Backend documentation
- [Migration Guide](./client/MIGRATION_GUIDE.md) - Frontend migration details

## 🎓 Next Steps

1. ✅ Install dependencies
2. ✅ Configure .env files
3. ✅ Setup database
4. ✅ Start development servers
5. ✅ Test existing features
6. ⏭️ Add new pages (Services, Stylists, etc.)
7. ⏭️ Implement booking system
8. ⏭️ Build admin dashboard
9. ⏭️ Add payment processing
10. ⏭️ Deploy to production

## 🤝 Support

For issues or questions:
1. Check the respective README files
2. Review the database schema in Prisma Studio
3. Test API endpoints in Postman
4. Check console logs for errors

---

**Happy Coding! 🎉**

Your project is ready for development. Start with the existing working features and build upon them!
