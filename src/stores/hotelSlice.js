
import { createSlice } from '@reduxjs/toolkit';

const hotelSlice = createSlice({
  name: 'hotels',
  initialState: { list: [], selected: null, loading: false, error: null },
  reducers: {},
});

export default hotelSlice.reducer;