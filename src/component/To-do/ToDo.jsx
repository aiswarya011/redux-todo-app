// src/components/ToDoComponent/ToDoComponent.jsx

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef } from "react";
import "../../App.css";
import { addTodo, deleteTodo, toggleTodo } from "../../features/To-do/todoSlice";
import { defaultSerializeQueryArgs } from "@reduxjs/toolkit/query";

function ToDoComponent() {
    const inputRef = useRef(null);

    const todos = useSelector(
        (state) => state.todo.items
    );

    const dispatch = useDispatch();

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    const handleSubmit = () => {
        const value = inputRef.current.value.trim();

        if (!value) return;

        dispatch(addTodo(value));

        inputRef.current.value = "";
        inputRef.current.focus();
    };

    const handleDelete = (id) => {
        if (!id) return;

        dispatch(deleteTodo(id));

        inputRef.current.value = "";
        inputRef.current.focus();
    };

    const handleComplete = (id) => {
        if (!id) return;

        dispatch(toggleTodo(id));

        inputRef.current.value = "";
        inputRef.current.focus();
    };

    useEffect(() => {
        console.log(todos);
    }, [todos]);

    return (
        <div className="container">
            <div className="todo-box">
                <h2>
                    To-Do List <span>📝</span>
                </h2>

                <div className="input-section">
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="add your task here"
                    />

                    <button onClick={handleSubmit}>
                        Add
                    </button>
                </div>

                <ul className="todo-list">
                     {todos.map((t) => (
                        <li
                            key={t.id}
                            className={
                                t.completed
                                    ? "completed"
                                    : ""
                            }
                        >
                            {/* Toggle */}
                            <span
                                className={`circle ${
                                    t.completed
                                        ? "checked"
                                        : ""
                                }`}
                                onClick={() =>
                                    handleComplete(
                                        t.id
                                    )
                                }
                            >
                                {t.completed
                                    ? "✔"
                                    : ""}
                            </span>

                            {/* Text */}
                            <span className="text">
                                {t.text}
                            </span>

                            {/* Delete */}
                            <button
                                className="delete"
                                disabled={
                                    t.completed
                                }
                                onClick={() =>
                                    handleDelete(
                                        t.id
                                    )
                                }
                            >
                                ×
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default ToDoComponent;