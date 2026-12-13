import React, { useState } from 'react';
import { Button, ListGroup, Modal } from 'react-bootstrap';
import { faCirclePlus, faCircleMinus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function DisplayProducts({ products, onAdd, onSubtract }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <h1 className="visually-hidden">Products</h1>
      <ListGroup className="rounded-0">
        {products.map(({ id, name, image, quantity, ratings }) => (
          <ListGroup.Item className="product" key={id}>
            <h2 className="h6 mb-1">{name}</h2>
            <div className="d-flex flex-wrap align-items-center gap-3">
              <button type="button" className="product-photo"
                aria-label={'View ' + name}
                onClick={() => setSelected({ name, image, ratings })}>
                <img src={image} alt={name} />
              </button>
              <div className="d-flex gap-2">
                <Button size="sm" variant="secondary" aria-label={'Add ' + name}
                  onClick={() => onAdd(id)}>
                  <FontAwesomeIcon icon={faCirclePlus} />
                </Button>
                <Button size="sm" variant="secondary" aria-label={'Subtract ' + name}
                  onClick={() => onSubtract(id)} disabled={quantity === 0}>
                  <FontAwesomeIcon icon={faCircleMinus} />
                </Button>
              </div>
              <div className="text-center">
                <span className="d-block small mb-1">Quantity</span>
                <output className="quantity" aria-label={name + ' quantity'}>{quantity}</output>
              </div>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>

      <Modal show={selected !== null} onHide={() => setSelected(null)}
        aria-labelledby="product-detail-title">
        {selected && (
          <>
            <Modal.Header closeButton>
              <Modal.Title as="h2" id="product-detail-title" className="h5">{selected.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img className="detail-photo" src={selected.image} alt={selected.name} />
              <p className="small mb-0">Ratings: {selected.ratings}/5</p>
            </Modal.Body>
          </>
        )}
      </Modal>
    </>
  );
}
