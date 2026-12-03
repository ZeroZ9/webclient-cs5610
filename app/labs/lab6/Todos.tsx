"use client";

import { useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

type Todo = { _id: string; title: string; completed: boolean };

// lab 6 todos, same idea as lab 5 but saved in mongo through mongoose
export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  // every server call goes through here so errors show the same way
  const run = async (action: () => Promise<void>) => {
    setError("");
    try {
      await action();
    } catch {
      setError(`Could not reach ${TODOS_API}.`);
    }
  };

  const findAll = () =>
    run(async () => setTodos((await axios.get<Todo[]>(TODOS_API)).data));

  const findCompleted = () =>
    run(async () =>
      setTodos(
        (await axios.get<Todo[]>(TODOS_API, { params: { completed: true } }))
          .data,
      ),
    );

  const create = () =>
    run(async () => {
      const { data } = await axios.post<Todo>(TODOS_API, {
        title: title.trim() || "New Task",
      });
      setTodos((current) => [...current, data]);
      setTitle("");
    });

  const toggle = (todo: Todo) =>
    run(async () => {
      const { data } = await axios.put<Todo>(`${TODOS_API}/${todo._id}`, {
        completed: !todo.completed,
      });
      setTodos((current) => current.map((t) => (t._id === data._id ? data : t)));
    });

  const remove = (todo: Todo) =>
    run(async () => {
      await axios.delete(`${TODOS_API}/${todo._id}`);
      setTodos((current) => current.filter((t) => t._id !== todo._id));
    });

  return (
    <div id="wd-lab6-todos" className="mt-6">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-lab6-todos-find-all"
          onClick={findAll}
          className="rounded bg-blue-600 px-3 py-1 text-white"
        >
          Find all
        </button>
        <button
          type="button"
          id="wd-lab6-todos-find-completed"
          onClick={findCompleted}
          className="rounded bg-blue-600 px-3 py-1 text-white"
        >
          Find completed
        </button>
        <label htmlFor="wd-lab6-todo-title" className="sr-only">
          Todo title
        </label>
        <input
          id="wd-lab6-todo-title"
          value={title}
          placeholder="New todo title"
          onChange={(e) => setTitle(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <button
          type="button"
          id="wd-lab6-todos-create"
          onClick={create}
          className="rounded bg-green-600 px-3 py-1 text-white"
        >
          Create
        </button>
      </div>
      {error && <p className="mt-2 text-red-600">{error}</p>}
      <ul id="wd-lab6-todo-list" className="mt-2 list-none p-0">
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggle(todo)}
              aria-label={`Completed: ${todo.title}`}
            />
            <span className={todo.completed ? "line-through" : ""}>
              {todo.title}
            </span>
            <button
              type="button"
              onClick={() => remove(todo)}
              className="rounded bg-red-600 px-2 text-sm text-white"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
