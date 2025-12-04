import React, { useReducer, useMemo } from 'react';
import { Container, Box, Typography, Paper } from '@mui/material';
import ProductForm from './ProductForm';
import ProductList from './ProductList';

const initialProducts = [
  { id: 1, name: 'Notebook', quantity: 5 },
  { id: 2, name: 'Pen', quantity: 10 },
];

function productsReducer(state, action) {
  switch (action.type) {
    case 'CREATE': {
      const { name, quantity } = action.payload;
      if (!name.trim()) return state;
      const nextId = state.length ? Math.max(...state.map(p => p.id)) + 1 : 1;
      const qty = Math.max(0, Number(quantity) || 0);
      const newProduct = { id: nextId, name: name.trim(), quantity: qty };
      return qty === 0 ? state : [...state, newProduct];
    }
    case 'UPDATE': {
      const { id, name, quantity } = action.payload;
      const qty = Math.max(0, Number(quantity) || 0);
      return state
        .map(p => (p.id === id ? { ...p, name: name.trim(), quantity: qty } : p))
        .filter(p => p.quantity > 0);
    }
    case 'INCREMENT': {
      const { id } = action.payload;
      return state.map(p => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p));
    }
    case 'DECREMENT': {
      const { id } = action.payload;
      const next = state.map(p =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity - 1) } : p
      );
      return next.filter(p => p.quantity > 0);
    }
    case 'REMOVE': {
      const { id } = action.payload;
      return state.filter(p => p.id !== id);
    }
    default:
      return state;
  }
}

export default function App() {
  const [products, dispatch] = useReducer(productsReducer, initialProducts);

  const editableProduct = useMemo(() => null, []); // placeholder if you add selection

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
       <h2> Product Maintenance</h2>
      </Typography>

      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <ProductForm
          onCreate={(name, quantity) => dispatch({ type: 'CREATE', payload: { name, quantity } })}
          onUpdate={(id, name, quantity) =>
            dispatch({ type: 'UPDATE', payload: { id, name, quantity } })
          }
          products={products}
        />
      </Paper>

      <Typography variant="h5" gutterBottom>
        Product Listing
      </Typography>

      <Box>
        <ProductList
          products={products}
          onIncrement={id => dispatch({ type: 'INCREMENT', payload: { id } })}
          onDecrement={id => dispatch({ type: 'DECREMENT', payload: { id } })}
          onRemove={id => dispatch({ type: 'REMOVE', payload: { id } })}
        />
      </Box>
    </Container>
  );
}
