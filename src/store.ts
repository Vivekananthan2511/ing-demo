import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../src/redux/auth/authSlice';
import dashboardReducer from '../src/redux/dashboard/dashboardSlice'
import addBookReducer from '../src/redux/addBook/addBookSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    addBook: addBookReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;