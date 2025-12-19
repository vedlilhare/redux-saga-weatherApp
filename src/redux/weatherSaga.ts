import { call, put, takeLatest } from 'redux-saga/effects';
import { fetchWeather } from '../api/weatherApi';
import {
  fetchWeatherRequest,
  fetchWeatherSuccess,
  fetchWeatherFailure,
} from './weatherSlice';

function* handleFetchWeatherWorker(
  action: ReturnType<typeof fetchWeatherRequest>
): any {
  try {
    const response = yield call(fetchWeather, action.payload);
    yield put(fetchWeatherSuccess(response.data));
  } catch (error: any) {
    yield put(
      fetchWeatherFailure(
        error.response?.data?.message || 'Something went wrong'
      )
    );
  }
}

/* =====================
   watcher Saga listens to actions
===================== */
export function* weatherSaga() {
  yield takeLatest(fetchWeatherRequest.type, handleFetchWeatherWorker);
}
