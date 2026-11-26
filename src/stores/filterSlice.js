import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  search: '',
  minPrice: '',
  maxPrice: '',
  page: 1,
  limit: 5, // hotels per page
};

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch(state, action) {
      if (state.search !== action.payload) {
        state.search = action.payload;
        state.page = 1; // a new search starts on page 1
      }
    },
    setPriceRange(state, action) {
      state.minPrice = action.payload.minPrice;
      state.maxPrice = action.payload.maxPrice;
      state.page = 1;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setSearch, setPriceRange, setPage, resetFilters } = filterSlice.actions;
export default filterSlice.reducer;