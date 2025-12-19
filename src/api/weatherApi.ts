import axios from 'axios';

const API_KEY = '3ffc0de950839ae1096cf00135312b92'; // no quotes inside, no spaces

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeather = (city: string) => {
  return axios.get(BASE_URL, {
    params: {
      q: city,
      appid: API_KEY,
      units: 'metric',
    },
  });
};
