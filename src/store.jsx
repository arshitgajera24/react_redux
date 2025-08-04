import { configureStore } from "@reduxjs/toolkit";
import { taskReducer } from "./features/tasks/taskSlice";

export const store = configureStore({
    reducer: {
        taskReducer: taskReducer.reducer,
    }
})



// console.log(store.dispatch(addTask("Hello 1")));
// console.log(store.dispatch(addTask("Hello 2")));
// console.log(store.dispatch(addTask("Hello 3")));
// console.log(store.getState());





// const ADD_TASK = "task/add";
// const DELETE_TASK = "task/delete";
// const FETCH_TASK = "task/fetch";

// const taskReducer = (state = initialState, action) => {
//     switch (action.type) {
//         case ADD_TASK:
//             return {
//                 ...state, task: [...state.task,action.payload],
//             }

//         case DELETE_TASK:
//             const updatedTask = state.task.filter((curTask, index) => {
//                 return index !== action.payload;
//             })
//             return {
//                 ...state, task: updatedTask,
//             }

//         case FETCH_TASK:
//             return {
//                 ...state, task: [...state.task, ...action.payload],
//             }
    
//         default:
//             return state;
//     }
// }

// export const store = createStore(taskReducer, composeWithDevTools( applyMiddleware(thunk)) );
// console.log(store);

// store.dispatch({type: DELETE_TASK, payload: 0});


// export const addTask = (data) => {
//     return {type: ADD_TASK, payload: data}
// }

// export const deleteTask = (index) => {
//     return {type: DELETE_TASK, payload: index}
// }

// store.dispatch(addTask("Task 1"));
// store.dispatch(addTask("Task 2"));
// store.dispatch(addTask("Task 3"));

// store.dispatch(deleteTask(2));

// export const fetchTasks = () => {
//     return async (dispatch) => {
//         try {
//             const res = await fetch("https://catfact.ninja/facts?limit=4");
//             const task = await res.json();
//             console.log(task.data);
//             dispatch({ type: FETCH_TASK, payload: task.data.map((curFact, index) => <div key={index}>{curFact.fact}</div>)})
//         } catch (error) {
//             console.log(error);
//         }
//     }
// }