import { configureStore } from "@reduxjs/toolkit";
import calendarReducer from "./slices/calendarSlice"; // updated path

export const store = configureStore({
  reducer: {
    calendar: calendarReducer,
  },
});