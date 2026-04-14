import { createSlice, nanoid } from "@reduxjs/toolkit";
import { loadState, saveState } from "./storage";

const fallbackState = {
  items: [
    { id: nanoid(), title: "Prepare portfolio", priority: "high", completed: false },
    { id: nanoid(), title: "Review JavaScript strings", priority: "medium", completed: true },
    { id: nanoid(), title: "Practice Redux Toolkit", priority: "low", completed: false },
  ],
  search: "",
  priorityFilter: "all",
};

const initialState = loadState() || fallbackState;

const persist = (state) => {
  saveState(state);
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.unshift(action.payload);
        persist(state);
      },
      prepare({ title, priority }) {
        return {
          payload: {
            id: nanoid(),
            title,
            priority,
            completed: false,
          },
        };
      },
    },
    toggleTodo(state, action) {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) todo.completed = !todo.completed;
      persist(state);
    },
    deleteTodo(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      persist(state);
    },
    updateSearch(state, action) {
      state.search = action.payload;
      persist(state);
    },
    updatePriorityFilter(state, action) {
      state.priorityFilter = action.payload;
      persist(state);
    },
    clearAll(state) {
      state.items = [];
      persist(state);
    },
  },
});

export const { addTodo, deleteTodo, toggleTodo, updateSearch, updatePriorityFilter, clearAll } = todosSlice.actions;
export default todosSlice.reducer;
