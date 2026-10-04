import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
const apiUrl='https://8080-eceeaeccefccdefbebddafeffadcbedb.premiumproject.examly.io';
 
export const fetchRequests = createAsyncThunk(
  'requests/fetchRequests',
  async () => {
    const response = await fetch(`${apiUrl}/api/v1/request/getAllRequest`,
    {
      headers: { authorization: `Bearer ${localStorage.getItem('token')}` }
  });
     
    if (!response.ok) throw new Error('Failed to fetch');
    const data = await response.json();
    console.log(data);
 
 
    return data.map(p => ({
      id: p._id,
      feedName: p.feedId?.feedName || 'Unknown Feed',
      userName: p.userId?.userName || `UserName`,
      livestock: p.livestockId?.name || 'Unknown Livestock',
      quantity: p.quantity,
      status: p.status,
      requestDate: p.requestDate,
    }));
   
  }
);
 
export const updateRequestStatus = createAsyncThunk(
  'requests/updateRequestStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${apiUrl}/api/v1/request/updateRequest/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ status }),
      });
 
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update request status');
      }
 
      return { id, status };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
 
const requestsSlice = createSlice({
  name: 'requests',
  initialState: {
    requests: [],
    searchTerm: '',
    loading: false,
    error: null,
  },
  reducers: {
    setRequestStatus(state, action) {
      const { id, status } = action.payload;
      const req = state.requests.find(r => r.id === id);
      if (req) req.status = status;
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchRequests.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.requests = action.payload;
      })
      .addCase(fetchRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Unknown error';
      })
      .addCase(updateRequestStatus.pending, (state) => {
        state.error = null;
      })
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload;
        const req = state.requests.find(r => r.id === id);
        if (req) {
          req.status = status;
        }
      })
      .addCase(updateRequestStatus.rejected, (state, action) => {
        state.error = action.payload || 'Failed to update status';
      });
  },
});
 
export const { setRequestStatus, setSearchTerm } = requestsSlice.actions;
 
export const selectRequests = state => state.requests.requests;
export const selectLoading = state => state.requests.loading;
export const selectError = state => state.requests.error;
 
export default requestsSlice.reducer;