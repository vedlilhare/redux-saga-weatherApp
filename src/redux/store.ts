import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import weatherReducer from './weatherSlice';
import { weatherSaga } from './weatherSaga';

/* =====================
   Saga Middleware
===================== */
const sagaMiddleware = createSagaMiddleware();

/* =====================
   Store
===================== */
export const store = configureStore({
  reducer: {
    weather: weatherReducer,
  },
  middleware: (getDefault) =>
    getDefault({ thunk: false }).concat(sagaMiddleware),
});

/* =====================
   Run Saga
===================== */
sagaMiddleware.run(weatherSaga);

/* =====================
   Types
===================== */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
