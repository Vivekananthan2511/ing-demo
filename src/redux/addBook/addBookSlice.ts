import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AddBookState } from "./modals";

const initialState: AddBookState = {
  loading: false,
  error: null,
};

export const addBookSlice = createSlice({
  name: 'addBook',
  initialState,
  reducers: {
    addBookStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    addBookSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },
    addBookFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { addBookStart, addBookSuccess, addBookFailure } = addBookSlice.actions;
export default addBookSlice.reducer;