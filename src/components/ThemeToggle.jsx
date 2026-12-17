import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/action/themeActions.js';

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  return (
    <Tooltip title={mode === 'dark' ? 'Светлая тема' : 'Тёмная тема'}>
      <IconButton onClick={() => dispatch(toggleTheme())}>
        {mode === 'dark' ? '☀️' : '🌙'}
      </IconButton>
    </Tooltip>
  );
}