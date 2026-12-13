import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import DisplayProducts from './displayProducts';
import Cart from './cart';

export default function Navbar({ products, onAdd, onSubtract }) {
  const total = products.map(({ quantity }) => quantity)
    .reduce((sum, quantity) => sum + quantity, 0);

  return (
    <BrowserRouter>
      <nav aria-label="Shop navigation" className="shop-header d-flex align-items-center justify-content-between gap-3">
        <Link to="/" className="shop-logo">Shop 2 <span className="logo-mark">R</span>eact</Link>
        <Link to="/cart" className="cart-link">
          <FontAwesomeIcon icon={faShoppingCart} className="me-2" />
          <span aria-live="polite">{total} {total === 1 ? 'item' : 'items'}</span>
          <span className="visually-hidden"> in cart</span>
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<DisplayProducts products={products} onAdd={onAdd} onSubtract={onSubtract} />} />
        <Route path="/cart" element={<Cart products={products} />} />
        <Route path="*" element={<h1 className="h4 p-3">Page unavailable</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
