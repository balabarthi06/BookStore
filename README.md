# NoolNest Online Book Store

NoolNest is a full-stack Online Book Store web application built with JavaScript (React + Node.js/Express) and Supabase PostgreSQL.

## Project Structure

```text
book-store/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── package.json
└── README.md
```

## Features

- **User Authentication**: Register & Login with JWT token storage.
- **Book Catalog & Search**: Filter by categories, price range, ratings, and keyword search.
- **Book Details**: Full book summary, stock status, ratings, and reviews.
- **Shopping Cart**: Real-time quantity management and persistence.
- **Checkout & Orders**: Address verification, cash-on-delivery & online payment mock modes, order summary, and real-time status tracking.
- **Admin Dashboard**: Analytics, catalog CRUD management, stock alerts, user directory, and order status updates.

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS v4, Lucide Icons, React Router v6
- **Backend**: Node.js, Express.js (MVC / Service pattern)
- **Database**: Supabase PostgreSQL (with memory fallback mode)
- **Language**: Pure JavaScript (ES Modules)
