import { useState } from "react"
import axios from "axios"
import { useEffect } from "react";

let TODOS = axios.create({
    baseURL: "http://localhost:5000"
})




export default function App() {

    let [todos, setTodos] = useState([]);

    let [statusFilter, setStatusFilter] = useState("");

    let [priorityFilter, setPriorityFilter] = useState("");




    async function fetchTodos() {

        try {

            let res = await TODOS.get("/allTodos", { params: { status: statusFilter, priority: priorityFilter } });
            setTodos(res.data.todos);
        } catch (err) {
            console.log(err);
        }
    }

    async function addTodo(todo) {
        try {
            await TODOS.post("/addTodo", todo);
            fetchTodos();
        } catch (err) {
            console.log(err);
        }
    }

    async function deleteTodo(id) {
        try {
            await TODOS.delete(`/deleteTodo/${id}`);
            fetchTodos();

        } catch (err) {
            console.log(err);
        }
    }

    async function updateTodo(id) {
        try {
            await TODOS.post(`/updateTodo/${id}`);
            fetchTodos();
        } catch (err) {
            console.log(err);
        }
    }

    function handleSubmit(e) {
        e.preventDefault();
        let { todo, priority } = e.target;

        let newTodo = {
            title: todo.value,
            priority: priority.value
        }
        addTodo(newTodo);
        todo.value = "";
        priority.value = "";

    }

    useEffect(() => {
        fetchTodos();
    }, [statusFilter, priorityFilter]);

    return (
        <>

            <h1 className="app-title">To-Do App</h1>

            <div className="todo-wrapper">
                <form className="todo-form" onSubmit={handleSubmit}>
                    <input className="todo-input" type="text" name="todo" id="todo" placeholder="Add Your Task" />
                    <select className="todo-select" name="priority" id="priority">
                        <option value="">Select Priority</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                    <input className="todo-submit" type="submit" value="Add To-Do" />
                </form>
                <div className="filter-bar">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                    >
                        <option value="">All Priority</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>

            </div>
            <div className="todo-card">

                {todos.map((v) =>
                    <div className="todo-item" key={v.id}>

                        <h2 className="todo-title">
                            {v.title} 

                            <button className={v.status == "Completed" ? "status-btn-completed" : "status-btn"} onClick={() => updateTodo(v.id)}>{v.status}</button>
                        </h2>
                        <p>Priority: {v.priority}</p>
                        <button className="delete-btn" onClick={() => deleteTodo(v.id)}>delete</button>
                    </div>
                )}
            </div>

        </>
    )
}