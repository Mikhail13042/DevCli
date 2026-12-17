import { createAsyncThunk } from '@reduxjs/toolkit';
import InventoryAPI from '../../services/inventoryService.js';
import { delay } from '../../utils/delay.js';

export const fetchEmployees = createAsyncThunk('employee/fetch', async () => {
  await delay();
  return [...InventoryAPI.all()];
});

export const addEmployee = createAsyncThunk('employee/add', async (data) => {
  await delay();
  InventoryAPI.add(data);
  return [...InventoryAPI.all()];
});

export const deleteEmployee = createAsyncThunk('employee/delete', async (id) => {
  await delay();
  InventoryAPI.delete(id);
  return [...InventoryAPI.all()];
});

export const updateEmployee = createAsyncThunk('employee/update', async ({ id, data }) => {
  await delay();
  InventoryAPI.update({ id, ...data });
  return [...InventoryAPI.all()];
});