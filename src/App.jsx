import { useMemo, useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { store } from './store/store.js';
import Login from './employees/login/Login.jsx';
import Employees from './employees/Employees.jsx';

function AppRoutes() {
  const user = useSelector((state) => state.auth.user);

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/inventory" replace /> : <Login />}
      />
      <Route
        path="/inventory"
        element={user ? <Employees /> : <Navigate to="/login" replace />}
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function ThemedApp() {
  const mode = useSelector((state) => state.theme.mode);

  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

  useEffect(() => {
    try {
      localStorage.setItem('themeMode', mode);
    } catch {
    }
  }, [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppRoutes />
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ThemedApp />
    </Provider>
  );
}