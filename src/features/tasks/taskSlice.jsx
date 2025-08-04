import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    task: [],
}

export const taskReducer = createSlice({
    name: "task",
    initialState,
    reducers: {
        addTask(state, action) {
            state.task.push(action.payload);
        },
        deleteTask(state, action) {
            state.task = state.task.filter((curTask, index) => index !== action.payload);
        },
        clearAll(state, action) {
            state.task = [];
        }
    }
})

export const { addTask, deleteTask, clearAll } = taskReducer.actions;