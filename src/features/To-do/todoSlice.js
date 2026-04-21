import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: 'todo',
    initialState: {
        items: []
    },
    reducers: {
        addTodo: (state, action) => {
            state.items.push({
                id: Date.now(),
                text: action.payload,
                completed: false
            });
        },
        deleteTodo: (state, action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload
            );
        },
        toggleTodo: (state, action) => {
            const todo = state.items.find(
                (item) => item.id === action.payload
            );

            if (todo) {
                todo.completed = !todo.completed;
            }
        }
    }
})

export const {
    addTodo,
    deleteTodo,
    toggleTodo
} = todoSlice.actions;

export default todoSlice.reducer;