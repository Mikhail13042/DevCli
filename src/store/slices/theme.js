import { createSlice } from '@reduxjs/toolkit';
import { toggleTheme } from '../action/themeActions.js';

const getSavedMode = () => {
  try {
    return localStorage.getItem('themeMode') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: getSavedMode() },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(toggleTheme, (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    });
  },
});

export default themeSlice.reducer;