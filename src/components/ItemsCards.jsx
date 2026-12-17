import { Box } from '@mui/material';
import ItemCard from './ItemCard.jsx';

export default function ItemsCards({ items, onDelete, onEdit }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 2,
      }}
    >
      {items.map((item) => (
        <ItemCard key={item.id} item={item} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </Box>
  );
}