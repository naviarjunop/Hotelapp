import { configureStore } from '@reduxjs/toolkit';
import hotelReducer from './hotelSlice';
import filterReducer from './filterSlice';

export const store = configureStore({
  reducer: {
    hotels: hotelReducer,
    filters: filterReducer,
  },
});