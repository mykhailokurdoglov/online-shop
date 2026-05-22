# Online Shop React App

Online Shop is a mini e-commerce web application created with React.
Users can browse products, view product details, add products to cart, create orders, register, log in and manage their profile.

## Features

- User registration
- User login
- Authentication with localStorage
- Protected routes
- Navigation bar
- Product list from REST API
- Product details page
- Shopping cart
- User-specific cart
- User-specific orders
- Add new product form
- Product search
- Category filter
- Dynamic home page
- Profile page

## Technologies Used

- React
- React Router DOM
- JavaScript
- CSS
- JSON Server
- REST API
- Git and GitHub

## Pages

- `/` - Home page
- `/products` - Product catalog
- `/products/:id` - Product details page
- `/add-product` - Add product form
- `/cart` - Shopping cart
- `/orders` - User orders
- `/profile` - User profile
- `/login` - Login page
- `/register` - Register page

## How to Run the Project

First install dependencies:

```bash
npm install
```

Run the React application:

```bash
npm run dev
```

Run JSON Server in another terminal:

```bash
npx json-server db.json --port 3001
```

React app will run on:

```text
http://localhost:5173
```

JSON Server will run on:

```text
http://localhost:3001
```

## Test Account

You can use the default account:

```text
Email: admin@test.com
Password: 123456
```

You can also create a new account using the registration page.

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
│
├── pages/
│   ├── AddProduct.jsx
│   ├── Cart.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Orders.jsx
│   ├── ProductDetails.jsx
│   ├── Products.jsx
│   ├── Profile.jsx
│   └── Register.jsx
│
├── App.jsx
├── index.css
└── main.jsx
```

## REST API

The project uses JSON Server as a fake REST API.

Main resources:

```text
/users
/products
/cart
/orders
```

Examples:

```text
GET /products
GET /products/:id
POST /users
POST /cart
POST /orders
DELETE /cart/:id
```

