import React, { Component } from 'react';
import products from './products';
import Navbar from './navbar';
import './styles.css';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = { products };
  }

  addQuantity = (id) => {
    this.setState(({ products }) => ({
      products: products.map((product) => product.id === id
        ? { ...product, quantity: product.quantity + 1 }
        : product)
    }));
  };

  subtractQuantity = (id) => {
    this.setState(({ products }) => ({
      products: products.map((product) => product.id === id
        ? { ...product, quantity: Math.max(0, product.quantity - 1) }
        : product)
    }));
  };

  render() {
    return (
      <main className="container py-4">
        <Navbar products={this.state.products} onAdd={this.addQuantity}
          onSubtract={this.subtractQuantity} />
      </main>
    );
  }
}
