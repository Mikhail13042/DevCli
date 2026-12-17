import { Card, CardContent, CardActions, Typography, Button } from '@mui/material';

export default function ItemCard({ item, onDelete, onEdit }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>{item.name}</Typography>
        <Typography variant="body2">Категория: {item.category}</Typography>
        <Typography variant="body2">Количество: {item.quantity}</Typography>
        <Typography variant="body2">Цена: {item.price} ₽</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" onClick={() => onEdit(item)}>Изменить</Button>
        <Button size="small" variant="contained" color="error" onClick={() => onDelete(item)}>
          Удалить
        </Button>
      </CardActions>
    </Card>
  );
}