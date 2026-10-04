const {createSlice}=require('@reduxjs/toolkit');
const feedSlice=createSlice({
    name:'feed',
    initialState:[],
    reducers:{
        setFeed:(state,action)=>{
            return action.payload
        },
        addFeed:(state,action)=>{
            state.push(action.payload);
        },
        updateFeed:(state,action)=>{
            const index=state.findIndex(feed=>feed._id===action.payload._id);
            if(index!==-1){
                state[index]=action.payload;
            }
        },
        deleteFeed:(state,action)=>{
            return state.filter(feed=>feed._id!==action.payload)
        }
    }
})
export const {setFeed,addFeed,updateFeed,deleteFeed}=feedSlice.actions;
export default feedSlice.reducer;