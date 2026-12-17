import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Paper, Typography, TextField, Button, Alert, CircularProgress, Stack,
} from '@mui/material';
import { loginUser } from '../../store/action/authActions.js';
import { validateLogin } from '../../utils/validation.js';
import ThemeToggle from '../../components/ThemeToggle.jsx';

export default function Login() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateLogin({ login, password });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    dispatch(loginUser({ login, password }))
      .unwrap()
      .then(() => navigate('/inventory'))
      .catch(() => {});
  };

  return (
    <Box
      sx={{
        minHeight: '100vh', bgcolor: 'background.default', position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
        <ThemeToggle />
      </Box>

      <Paper sx={{ p: 4, width: 360 }}>
        <Typography variant="h4" align="center" gutterBottom>Welcome</Typography>
        <Typography align="center" color="text.secondary" sx={{ mb: 3 }}>
          Login to get started!
        </Typography>

        <form onSubmit={handleSubmit} noValidate>
          <Stack spacing={2}>
            <TextField
              label="Логин" value={login} onChange={(e) => setLogin(e.target.value)}
              error={Boolean(errors.login)} helperText={errors.login}
            />
            <TextField
              label="Пароль" type="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={Boolean(errors.password)} helperText={errors.password}
            />

            {error && <Alert severity="error">{error}</Alert>}

            <Button type="submit" variant="contained" size="large" disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
            </Button>
          </Stack>
        </form>

        <Typography variant="caption" color="text.secondary" display="block" align="center" sx={{ mt: 2 }}>
          Тестовые аккаунты: admin / 123, user / 456
        </Typography>
      </Paper>
    </Box>
  );
}