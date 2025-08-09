import { createSlice } from "@reduxjs/toolkit"

const initialState =  {
    todoList : [],
    snackbar : "",
}

const todoSlice = createSlice({
    name:"app",
    initialState,
    reducers:{
        setTodoList: (state,action)=>{
            state.todoList = action.payload
        },

        notifyUser:(state,action)=>{
            state.snackbar = action.payload
        },
    }
})

export default todoSlice.reducer;
export const {setTodoList,notifyUser} = todoSlice.actions;