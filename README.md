# E-commerce Digital Device Platform (React)

A full-featured e-commerce UI for digital devices (mobiles, laptops, accessories) built with **React**, **React Router**, **Bootstrap**, and **Context API**.

## Features

- Product listing (responsive grid)
- Product detail page
- Add to cart / remove from cart
- Cart page with quantity management
- Category filtering (mobiles, laptops, accessories)
- Search (via URL query param `q`)
- Total price calculation (subtotal + shipping)

## Folder Structure

```
src/
├── components/
│    ├── Navbar.jsx
│    ├── ProductCard.jsx
│    ├── CartItem.jsx
│
├── pages/
│    ├── Home.jsx
│    ├── ProductDetail.jsx
│    ├── Cart.jsx
│
├── data/
│    ├── products.js
│
├── context/
│    ├── CartContext.js
│
├── App.js
```

## Prerequisites

- Install **Node.js LTS (18+)** so you have `node` and `npm` available in your terminal.

## Run Locally

From the project root:

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

