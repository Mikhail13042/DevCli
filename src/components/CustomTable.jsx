import { useState, useMemo } from 'react';
import {
  Table, TableHead, TableBody, TableRow, TableCell, TableContainer, TableSortLabel,
  TablePagination, Paper, Chip, Tooltip, IconButton, Stack, Typography, styled,
} from '@mui/material';
import { tableCellClasses } from '@mui/material/TableCell';

// своя стилизация стандартных компонентов MUI
const HeadCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#1e293b',
    color: '#fff',
    fontWeight: 700,
    whiteSpace: 'nowrap',
  },
}));

const StripedRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(even)': { backgroundColor: theme.palette.action.hover },
  '&:hover': { backgroundColor: theme.palette.action.selected },
}));

const columns = [
  { key: 'id', label: 'Id' },
  { key: 'name', label: 'Название' },
  { key: 'category', label: 'Категория' },
  { key: 'quantity', label: 'Количество' },
  { key: 'price', label: 'Цена' },
];

export default function CustomTable({ items, onDelete, onEdit }) {
  const [orderBy, setOrderBy] = useState('id');
  const [order, setOrder] = useState('asc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleSort = (key) => {
    const isAsc = orderBy === key && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(key);
  };

  const rows = useMemo(() => {
    const sorted = [...items].sort((a, b) => {
      const x = a[orderBy];
      const y = b[orderBy];
      const result =
        typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'ru');
      return order === 'asc' ? result : -result;
    });
    return sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [items, orderBy, order, page, rowsPerPage]);

  return (
    <Paper sx={{ borderRadius: 3, overflow: 'hidden', boxShadow: 3 }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <HeadCell key={col.key} sortDirection={orderBy === col.key ? order : false}>
                  <TableSortLabel
                    active={orderBy === col.key}
                    direction={orderBy === col.key ? order : 'asc'}
                    onClick={() => handleSort(col.key)}
                    sx={{
                      color: '#fff !important',
                      '& .MuiTableSortLabel-icon': { color: '#fff !important' },
                    }}
                  >
                    {col.label}
                  </TableSortLabel>
                </HeadCell>
              ))}
              <HeadCell>Действие</HeadCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((item) => (
              <StripedRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>
                  <Chip label={item.category} size="small" color="primary" variant="outlined" />
                </TableCell>
                <TableCell>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: item.quantity < 10 ? 700 : 400,
                      color: item.quantity < 10 ? 'error.main' : 'inherit',
                    }}
                  >
                    {item.quantity}
                  </Typography>
                </TableCell>
                <TableCell>{item.price} ₽</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Изменить">
                      <IconButton color="primary" onClick={() => onEdit(item)}>✏️</IconButton>
                    </Tooltip>
                    <Tooltip title="Удалить">
                      <IconButton color="error" onClick={() => onDelete(item)}>🗑️</IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </StripedRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={items.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Строк на странице:"
      />
    </Paper>
  );
}