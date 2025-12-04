import React from 'react';
import { Stack } from '@mui/material';
import ProductItem from './ProductItem';

export default function ProductList({ products, onIncrement, onDecrement, onRemove }) {
  if (!products.length) {
    return <div>No products available.</div>;
  }

  return (
    <Stack spacing={2}>
      {products.map(p => (
        <ProductItem
          key={p.id}
          product={p}
          onIncrement={() => onIncrement(p.id)}
          onDecrement={() => onDecrement(p.id)}
          onRemove={() => onRemove(p.id)}
        />
      ))}
    </Stack>
  );
}
