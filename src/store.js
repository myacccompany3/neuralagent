import { createSlice, configureStore } from '@reduxjs/toolkit';

const appSlice = createSlice({
  name: 'app',
  initialState: {
    isAppLoading: true,
    isFullLoading: false,
    isLoadingDialog: false,
  },
  reducers: {
    setAppLoading: (state, action) => { state.isAppLoading = action.payload; },
    setLoadingDialog: (state, action) => { state.isLoadingDialog = action.payload; },
  },
});

export const { setAppLoading, setLoadingDialog } = appSlice.actions;
export const store = configureStore({ reducer: appSlice.reducer });