import React from 'react';
import { Paper, Stack, Typography, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteIcon from '@mui/icons-material/Delete';

export default function ProductItem({ product, onIncrement, onDecrement, onRemove }) {
  const { name, quantity } = product;

  return (
    <Paper elevation={0} sx={{ p: 2, border: '1px solid #e0e0e0' }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
        <Typography variant="subtitle1">{name}</Typography>
        <Typography variant="body2">Quantity: {quantity}</Typography>
        <Stack direction="row" spacing={1}>
          <IconButton color="primary" aria-label="increase" onClick={onIncrement}>
            <AddIcon />
          </IconButton>
          <IconButton
            color="primary"
            aria-label="decrease"
            onClick={onDecrement}
            disabled={quantity === 0}
          >
            <RemoveIcon />
          </IconButton>
          <IconButton
            color="error"
            aria-label="remove"
            onClick={onRemove}
            disabled={quantity > 0}
            title="Removable when quantity is 0"
          >
            <DeleteIcon />
          </IconButton>
        </Stack>
      </Stack>
    </Paper>
  );
}
