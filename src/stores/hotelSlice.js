import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';


const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const buildPayload = async ({ imageFile, image, ...values }) => {
  let img = image || '';
  if (imageFile) img = await fileToBase64(imageFile);
  return {
    ...values,
    latitude: Number(values.latitude),
    longitude: Number(values.longitude),
    price: Number(values.price),
    image: img,
  };
};

const errorMessage = (err) => err.response?.data?.message || err.message;

export const fetchHotels = createAsyncThunk(
  'hotels/fetchHotels',
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await api.get('/hotels', { params });
      if (!Array.isArray(res.data)) {
        return rejectWithValue('The server did not return a hotel list. Check the API address.');
      }
      return { items: res.data, total: Number(res.headers['x-total-count'] ?? res.data.length) };
    } catch (err) {
      return rejectWithValue(errorMessage(err));
    }
  }
);

export const fetchHotelById = createAsyncThunk(
  'hotels/fetchHotelById',
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/hotels/${id}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(errorMessage(err));
    }
  }
);

export const createHotel = createAsyncThunk(
  'hotels/createHotel',
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.post('/hotels', await buildPayload(formData));
      return res.data;
    } catch (err) {
      return rejectWithValue(errorMessage(err));
    }
  }
);

export const updateHotel = createAsyncThunk(
  'hotels/updateHotel',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/hotels/${id}`, await buildPayload(data));
      return res.data;
    } catch (err) {
      return rejectWithValue(errorMessage(err));
    }
  }
);

export const deleteHotel = createAsyncThunk(
  'hotels/deleteHotel',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/hotels/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(errorMessage(err));
    }
  }
);

const hotelSlice = createSlice({
  name: 'hotels',
  initialState: {
    list: [],
    total: 0,
    selected: null,
    loading: false,
    error: null,
    message: null,
  },
  reducers: {
    clearMessage: (state) => {
      state.message = null;
      state.error = null;
    },
    clearSelected: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHotels.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchHotels.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchHotels.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(fetchHotelById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchHotelById.fulfilled, (state, action) => { state.loading = false; state.selected = action.payload; })
      .addCase(fetchHotelById.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(createHotel.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createHotel.fulfilled, (state) => { state.loading = false; state.message = 'Hotel added successfully'; })
      .addCase(createHotel.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(updateHotel.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(updateHotel.fulfilled, (state) => { state.loading = false; state.message = 'Hotel updated successfully'; })
      .addCase(updateHotel.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(deleteHotel.fulfilled, (state, action) => {
        state.list = state.list.filter((h) => h.id !== action.payload);
        state.message = 'Hotel deleted successfully';
      })
      .addCase(deleteHotel.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { clearMessage, clearSelected } = hotelSlice.actions;
export default hotelSlice.reducer;