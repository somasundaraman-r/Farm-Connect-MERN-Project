import {createSlice} from '@reduxjs/toolkit';

const livestockSlice=createSlice({
    name:"livestocks",
    initialState:[],
    reducers:{
        setLivestockList:(_state,action)=>{
            return action.payload;
        },
        deleteLivestock:(state,action)=>{
            const index=state.findIndex(livestock=>livestock._id==action.payload);
            if(index!==-1)
            state.splice(index,1);
        },
        updateLivestock:(state,action)=>{
            const index=state.findIndex(livestock=>livestock._id==action.payload._id);
            if(index!==-1){
                state[index]=action.payload;
            }
        }
    }

})
export const {setLivestockList, deleteLivestock, updateLivestock}=livestockSlice.actions;
export default livestockSlice.reducer;