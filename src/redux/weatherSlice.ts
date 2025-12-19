import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WeatherState {
  data: any;
  loading: boolean;
  error: string | null;
}

const initialState: WeatherState = {
  data: null,
  loading: false,
  error: null,
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    fetchWeatherRequest(state, action: PayloadAction<string>) {
      state.loading = true;
      state.error = null;
      state.data = null;
    },
    fetchWeatherSuccess(state, action: PayloadAction<any>) {
      state.loading = false;
      state.data = action.payload;
    },
    fetchWeatherFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
      state.data = null;
    },
    resetWeatherState() {
      return initialState;
    },
  },
});

export const {
  fetchWeatherRequest,
  fetchWeatherSuccess,
  fetchWeatherFailure,
  resetWeatherState,
} = weatherSlice.actions;

export default weatherSlice.reducer;
