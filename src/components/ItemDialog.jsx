import { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Stack,
} from '@mui/material';
import { validateItem } from '../utils/validation.js';

const empty = { name: '', category: '', quantity: 1, price: '' };

export default function ItemDialog({ open, item, onClose, onSubmit }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(item ?? empty);
      setErrors({});
    }
  }, [open, item]);

  const change = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const handleSave = () => {
    const found = validateItem(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit({
      name: String(form.name).trim(),
      category: String(form.category).trim(),
      quantity: Number(form.quantity),
      price: Number(form.price),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{item ? 'Редактирование товара' : 'Новый товар'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Название" value={form.name} onChange={change('name')}
            error={Boolean(errors.name)} helperText={errors.name}
          />
          <TextField
            label="Категория" value={form.category} onChange={change('category')}
            error={Boolean(errors.category)} helperText={errors.category}
          />
          <TextField
            label="Количество" type="number" value={form.quantity} onChange={change('quantity')}
            error={Boolean(errors.quantity)} helperText={errors.quantity}
          />
          <TextField
            label="Цена" type="number" value={form.price} onChange={change('price')}
            error={Boolean(errors.price)} helperText={errors.price}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button variant="contained" onClick={handleSave}>Сохранить</Button>
      </DialogActions>
    </Dialog>
  );
}