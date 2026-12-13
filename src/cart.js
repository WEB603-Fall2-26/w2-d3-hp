import React from 'react';
import { ListGroup } from 'react-bootstrap';

export default function Cart({ products }) {
  const selected = products.filter(({ quantity }) => quantity > 0);

  return (
    <section className="cart-view p-3 p-sm-4">
      <h1 className="h4">Your Cart Items</h1>
      {selected.length === 0 ? <p>Your cart is empty.</p> : (
        <ListGroup className="rounded-0">
          {selected.map(({ id, name, image, quantity }) => (
            <ListGroup.Item key={id} className="d-flex gap-3 align-items-center">
              <figure className="m-0 cart-product">
                <img src={image} alt="" />
                <figcaption className="small">{name}</figcaption>
              </figure>
              <strong className="small">Quantity: {quantity}</strong>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </section>
  );
}
