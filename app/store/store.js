import { configureStore } from '@reduxjs/toolkit';
import contactsReducer from './slices/contactsSlice';
import callReducer from './slices/callSlice';
import callLogReducer from './slices/callLogSlice';

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    call: callReducer,
    callLog: callLogReducer,
  },
});