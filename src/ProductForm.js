import React, { useState } from 'react';
import { Stack, TextField, Button, MenuItem } from '@mui/material';

export default function ProductForm({ onCreate, onUpdate, products }) {
  const [mode, setMode] = useState('create'); // 'create' | 'update'
  const [selectedId, setSelectedId] = useState('');
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  const reset = () => {
    setName('');
    setQuantity('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    const qty = Math.max(0, Number(quantity) || 0);
    if (mode === 'create') {
      onCreate(name, qty);
      reset();
    } else if (mode === 'update' && selectedId) {
      onUpdate(Number(selectedId), name, qty);
      reset();
    }
  };

  const handleSelectProduct = id => {
    setSelectedId(id);
    const p = products.find(pr => pr.id === Number(id));
    if (p) {
      setName(p.name);
      setQuantity(String(p.quantity));
    } else {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }}>
        <Button
          variant={mode === 'create' ? 'contained' : 'outlined'}
          onClick={() => {
            setMode('create');
            setSelectedId('');
            reset();
          }}
        >
          Create
        </Button>
        <Button
          variant={mode === 'update' ? 'contained' : 'outlined'}
          onClick={() => setMode('update')}
        >
          Update
        </Button>
      </Stack>

      {mode === 'update' && (
        <TextField
          select
          label="Select product to update"
          value={selectedId}
          onChange={e => handleSelectProduct(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        >
          {products.map(p => (
            <MenuItem key={p.id} value={p.id}>
              {p.name} (qty: {p.quantity})
            </MenuItem>
          ))}
        </TextField>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          label="Product name"
          value={name}
          onChange={e => setName(e.target.value)}
          fullWidth
          required
        />
        <TextField
          label="Quantity"
          type="number"
          inputProps={{ min: 0 }}
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          fullWidth
          required
        />
      </Stack>

      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        {mode === 'create' ? 'Add Product' : 'Save Changes'}
      </Button>
    </form>
  );
}
