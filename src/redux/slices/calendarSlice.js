import { createSlice } from "@reduxjs/toolkit";
import { dummyData } from "@/data/dummyData";

const calendarSlice = createSlice({
  name: "calendar",
  initialState: {
    calendarData: dummyData,
    selectedDate: null,
    selectedData: [],
  },
  reducers: {
    selectDate: (state, action) => {
      state.selectedDate = action.payload;
      state.selectedData = state.calendarData[action.payload] || [];
    },
  },
});

export const { selectDate } = calendarSlice.actions;
export default calendarSlice.reducer;