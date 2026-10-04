// store.js
import { configureStore } from '@reduxjs/toolkit';
import livestockReducer from './redux/livestockSlice';
import feedSlice from './redux/feedSlice';
import requestsReducer from './redux/RequestSlice';
import myRequestsReducer  from './redux/requestsSlice';

const store = configureStore({
  reducer: {
    livestocks: livestockReducer,
    feed: feedSlice,
    requests: requestsReducer,
    myRequests: myRequestsReducer,

  },
});

export default store;
