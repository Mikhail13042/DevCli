import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Container, Typography, Button, Stack, Alert, Backdrop, CircularProgress,
  ToggleButton, ToggleButtonGroup, Divider,
} from '@mui/material';
import StandardTable from '../components/StandardTable.jsx';
import CustomTable from '../components/CustomTable.jsx';
import ItemsCards from '../components/ItemsCards.jsx';
import ItemDialog from '../components/ItemDialog.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import {
  fetchEmployees, addEmployee, deleteEmployee, updateEmployee,
} from '../store/action/employeeAction.js';
import { logoutUser } from '../store/action/authActions.js';

export default function Employees() {
  const [view, setView] = useState('standard'); // 'standard' | 'custom' | 'cards'
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const { list: items, loading, error } = useSelector((state) => state.employee);

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const openAdd = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  const handleSubmit = (data) => {
    if (editingItem) dispatch(updateEmployee({ id: editingItem.id, data }));
    else dispatch(addEmployee(data));
    setDialogOpen(false);
  };

  const confirmDelete = () => {
    dispatch(deleteEmployee(deletingItem.id));
    setDeletingItem(null);
  };

  const logout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  const renderList = () => {
    if (view === 'standard') {
      return <StandardTable items={items} onDelete={setDeletingItem} onEdit={openEdit} />;
    }
    if (view === 'custom') {
      return <CustomTable items={items} onDelete={setDeletingItem} onEdit={openEdit} />;
    }
    return <ItemsCards items={items} onDelete={setDeletingItem} onEdit={openEdit} />;
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 3 }}>
      <Container maxWidth="md">
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h5">Спортивный инвентарь</Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2">
              Вы вошли как: <strong>{user.name}</strong>
            </Typography>
            <ThemeToggle />
            <Button variant="outlined" onClick={logout}>Выйти</Button>
          </Stack>
        </Stack>

        <Button variant="contained" color="success" onClick={openAdd}>
          Добавить товар
        </Button>

        <Divider sx={{ my: 3 }} />

        <ToggleButtonGroup
          exclusive
          value={view}
          onChange={(e, value) => value && setView(value)}
          sx={{ mb: 2 }}
        >
          <ToggleButton value="standard">Стандартная таблица</ToggleButton>
          <ToggleButton value="custom">Кастомная таблица</ToggleButton>
          <ToggleButton value="cards">Карточки</ToggleButton>
        </ToggleButtonGroup>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {!loading && items.length === 0 ? (
          <Typography>Список пуст</Typography>
        ) : (
          renderList()
        )}
      </Container>

      <ItemDialog
        open={dialogOpen}
        item={editingItem}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={Boolean(deletingItem)}
        title="Удалить товар?"
        text={deletingItem ? `Товар «${deletingItem.name}» будет удалён.` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setDeletingItem(null)}
      />

      <Backdrop open={loading} sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.modal + 1 }}>
        <CircularProgress color="inherit" />
      </Backdrop>
    </Box>
  );
}