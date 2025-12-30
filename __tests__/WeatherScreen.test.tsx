import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import WeatherScreen from "../src/screens/WeatherScreen";

import { useDispatch, useSelector } from "react-redux";
import {
  fetchWeatherRequest,
  resetWeatherState,
} from "../src/redux/weatherSlice";
import type { RootState } from "../src/redux/store";

declare const global: any;

// ---- MOCK react-redux
jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

// ---- MOCK actions
jest.mock("../src/redux/weatherSlice", () => ({
  fetchWeatherRequest: jest.fn((city: string) => ({
    type: "weather/fetchWeatherRequest",
    payload: city,
  })),
  resetWeatherState: jest.fn(() => ({
    type: "weather/resetWeatherState",
  })),
}));

// ---- MOCK alert
global.alert = jest.fn();

describe("WeatherScreen", () => {
  const mockedUseSelector = useSelector as jest.MockedFunction<
    typeof useSelector
  >;

  const mockedUseDispatch = useDispatch as jest.MockedFunction<
    typeof useDispatch
  >;

  let mockDispatch: jest.Mock;

  beforeEach(() => {
    mockDispatch = jest.fn();
    mockedUseDispatch.mockReturnValue(mockDispatch);

    mockedUseSelector.mockImplementation(
      (selector: (s: RootState) => any) =>
        selector({
          // this matches your real slice structure
          weather: {
            loading: false,
            data: null,
            error: null,
          },
        } as any)
    );

    jest.clearAllMocks();
  });

  it("renders title and input", () => {
    const { getByText, getByPlaceholderText } = render(<WeatherScreen />);

    expect(getByText("🌦️ Weather App")).toBeTruthy();
    expect(getByPlaceholderText("Enter city name")).toBeTruthy();
  });

  it("resets and alerts if city is empty", () => {
    const { getByText } = render(<WeatherScreen />);

    fireEvent.press(getByText("Search Weather"));

    expect(resetWeatherState).toHaveBeenCalled();
    expect(global.alert).toHaveBeenCalledWith("Please enter a city name");
    expect(mockDispatch).toHaveBeenCalled();
  });

  it("dispatches fetchWeatherRequest when city entered", () => {
    const { getByPlaceholderText, getByText } = render(<WeatherScreen />);

    fireEvent.changeText(
      getByPlaceholderText("Enter city name"),
      "Mumbai"
    );

    fireEvent.press(getByText("Search Weather"));

    expect(fetchWeatherRequest).toHaveBeenCalledWith("Mumbai");
    expect(mockDispatch).toHaveBeenCalledWith({
      type: "weather/fetchWeatherRequest",
      payload: "Mumbai",
    });
  });

  it("shows loading state", () => {
    mockedUseSelector.mockImplementation(
      (selector: any) =>
        selector({
          weather: {
            loading: true,
            data: null,
            error: null,
          },
        })
    );

    const { getByText } = render(<WeatherScreen />);
    expect(getByText("Loading...")).toBeTruthy();
  });

  it("shows error message", () => {
    mockedUseSelector.mockImplementation(
      (selector: any) =>
        selector({
          weather: {
            loading: false,
            data: null,
            error: "City not found",
          },
        })
    );

    const { getByText } = render(<WeatherScreen />);
    expect(getByText("❌ City not found")).toBeTruthy();
  });

  it("shows weather data", () => {
    mockedUseSelector.mockImplementation(
      (selector: any) =>
        selector({
          weather: {
            loading: false,
            error: null,
            data: {
              name: "Delhi",
              main: { temp: 30 },
              weather: [{ description: "haze" }],
            },
          },
        })
    );

    const { getByText } = render(<WeatherScreen />);

    expect(getByText("Delhi")).toBeTruthy();
    expect(getByText("30 °C")).toBeTruthy();
    expect(getByText("haze")).toBeTruthy();
  });
});
