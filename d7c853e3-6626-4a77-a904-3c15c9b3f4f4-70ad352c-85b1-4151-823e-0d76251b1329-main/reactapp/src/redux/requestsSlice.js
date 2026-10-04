import { createSlice } from '@reduxjs/toolkit';

const myRequestsSlice = createSlice({
  name: 'myRequests',
  initialState: [],
  reducers: {
    setMyRequests: (state, action) => {
      return action.payload;
    },
    addMyRequest: (state, action) => {
      state.push(action.payload);
    },
    deleteMyRequest: (state, action) => {
      return state.filter(req => req._id !== action.payload);
    },
  },
});

export const { setMyRequests, addMyRequest, deleteMyRequest } = myRequestsSlice.actions;
export default myRequestsSlice.reducer;