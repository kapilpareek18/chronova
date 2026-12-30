# Chronova – Luxury Watch E-commerce

Chronova is a full-stack luxury watch e-commerce application designed to provide a modern and responsive online shopping experience. Users can explore watches, create accounts, log in, and manage their shopping carts.

## Live Demo

[Visit Chronova](https://chronova-six.vercel.app)

## GitHub Repository

[View Source Code](https://github.com/kapilpareek18/chronova)

## Features

- Responsive homepage and navigation.
- Product catalogue with watch listings.
- User registration and login.
- Session-based authentication.
- MongoDB-backed shopping cart.
- Add products to cart.
- Increase and decrease product quantities.
- Remove products from cart.
- Cart persistence across page refreshes.
- Responsive interface for desktop and mobile devices.

## Tech Stack

**Frontend**
- Next.js
- React
- JavaScript
- CSS

**Backend**
- Next.js API Routes
- Node.js
- MongoDB
- Mongoose

## Project Structure

```text
Ecommerce/
├── app/
│   ├── api/
│   ├── components/
│   ├── products/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── public/
├── scripts/
├── .gitignore
├── package.json
└── README.md
```

*The structure above is illustrative. Refer to the actual repository for the complete folder layout.*

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or accessible MongoDB instance
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/kapilpareek18/chronova.git
cd chronova
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root and configure the required variables using your own credentials.

```env
DATABASE_URL=your_mongodb_connection_string
MONGODB_DNS_SERVERS=your_dns_servers
SESSION_SECRET=your_session_secret
```

Never commit your `.env` file or expose your credentials publicly.

### Run Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Deployment

Chronova is deployed using Vercel.

Live application: https://chronova-six.vercel.app

## Future Improvements

- Payment gateway integration.
- Product search and filtering.
- Order management and tracking.
- Admin dashboard.
- Improved product recommendations.

## Author

**Kapil Pareek**

GitHub: [@kapilpareek18](https://github.com/kapilpareek18)

---

*Chronova – A modern approach to luxury watch shopping.*
