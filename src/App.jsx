import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  deleteTodo,
  toggleTodo,
  updateSearch,
  updatePriorityFilter,
  clearAll,
} from "./features/todos/todosSlice";

const priorities = ["all", "low", "medium", "high"];

export default function App() {
  const dispatch = useDispatch();
  const { items, search, priorityFilter } = useSelector((state) => state.todos);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");

  const visibleTodos = useMemo(() => {
    return items.filter((todo) => {
      const matchesSearch = todo.title.toLowerCase().includes(search.toLowerCase());
      const matchesPriority = priorityFilter === "all" || todo.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  }, [items, search, priorityFilter]);

  const stats = useMemo(() => {
    return {
      total: items.length,
      done: items.filter((item) => item.completed).length,
      high: items.filter((item) => item.priority === "high").length,
    };
  }, [items]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    dispatch(addTodo({ title: value, priority }));
    setTitle("");
    setPriority("medium");
  };

  return (
    <div className="page dark-page">
      <div className="layout-grid">
        <section className="panel">
          <h1>Priority Todo RTK</h1>
          <p className="subtitle">Search + filter + localStorage + statistics</p>

          <form onSubmit={handleSubmit} className="stack gap-12">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
            />
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button type="submit">Add task</button>
          </form>
        </section>

        <section className="panel">
          <div className="stats-grid">
            <div className="stat-card"><span>Total</span><strong>{stats.total}</strong></div>
            <div className="stat-card"><span>Done</span><strong>{stats.done}</strong></div>
            <div className="stat-card"><span>High</span><strong>{stats.high}</strong></div>
          </div>

          <div className="toolbar">
            <input
              type="text"
              value={search}
              onChange={(e) => dispatch(updateSearch(e.target.value))}
              placeholder="Search..."
            />
            <div className="chips">
              {priorities.map((item) => (
                <button
                  key={item}
                  className={priorityFilter === item ? "chip active" : "chip"}
                  onClick={() => dispatch(updatePriorityFilter(item))}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="todo-cards">
            {visibleTodos.map((todo) => (
              <article key={todo.id} className="todo-card">
                <div>
                  <div className="todo-top">
                    <span className={`badge ${todo.priority}`}>{todo.priority}</span>
                    <span className="small">{todo.completed ? "Completed" : "In progress"}</span>
                  </div>
                  <h3 className={todo.completed ? "done" : ""}>{todo.title}</h3>
                </div>

                <div className="card-actions">
                  <button onClick={() => dispatch(toggleTodo(todo.id))}>
                    {todo.completed ? "Undo" : "Done"}
                  </button>
                  <button className="danger" onClick={() => dispatch(deleteTodo(todo.id))}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>

          {visibleTodos.length === 0 && <p className="empty">Nothing found</p>}

          <button className="danger full" onClick={() => dispatch(clearAll())}>
            Clear all tasks
          </button>
        </section>
      </div>
    </div>
  );
}
