import { useState } from "react";
import { MdDeleteForever } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux"
import { addTask, clearAll, deleteTask } from "../features/tasks/taskSlice";

export const Todo = () => {

    const [userTask, setUserTask] = useState("");
    const data = useSelector((state) => state.taskReducer.task);
    const dispatch = useDispatch();

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if(userTask !== "")
        {
            dispatch(addTask(userTask));
            setUserTask("");
        }
    }

    const handleTaskDelete = (id) => {
        dispatch(deleteTask(id));
    }

    const handleClear = () => {
        dispatch(clearAll());
    }

    return (
        <div className="container">
            <div className="todo-app">
                <h1>
                    <i className="fa-regular fa-pen-to-square"></i>To-Do List : 
                </h1>
                <div className="row">
                    <form onSubmit={handleFormSubmit}>
                        <input type="text" id="input-box" placeholder="Add a New Task" value={userTask} onChange={(e) => setUserTask(e.target.value)}/>
                        <button>Add Task</button>
                    </form>
                </div>
                <ul id="list-container">
                    {
                        data?.map((curElem, index) => {
                            return <li key={index}>
                                <p>{index} : {curElem}</p>
                                <div>
                                    <MdDeleteForever className="icon-style" onClick={() => handleTaskDelete(index)}/>
                                </div>
                            </li>
                        })
                    }
                </ul>
                <center><button onClick={handleClear}>Clear</button></center>
            </div>
        </div>
    )
}