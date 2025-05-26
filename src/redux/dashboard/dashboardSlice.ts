import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookType } from "../../utils/modals";
import type { DashboardState } from "./modals";

const initialState: DashboardState = {
  books: [],
  loading: false,
  error: null,
};


export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setLoader: (state, action: PayloadAction<boolean>) =>{
      state.loading = action.payload;
    },
    getBooksStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getBooksSuccess: (state, action: PayloadAction<BookType[]>) => {
      state.loading = false;
      state.books = action.payload;
      state.error = null;
    },
    getBooksFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.books = [];
      state.error = action.payload;
    },
    setFavBooks: (state, action:PayloadAction<BookType[]>) => {
      state.loading = false;
      state.books = action.payload;
    }
  },
});

export const { getBooksStart, getBooksSuccess, getBooksFailure, setLoader, setFavBooks } = dashboardSlice.actions;
export default dashboardSlice.reducer;