"use client";
import { useState } from "react";
import * as client from "./client";
export default function Todos() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [message, setMessage] = useState("");
  const findAllTodos = async () => {
    const todos = await client.findAllTodos();
    setTodos(todos);
    setMessage(`Retrieved ${todos.length} todos`);
  };
  const findCompletedTodos = async () => {
    const todos = await client.findCompletedTodos();
    setTodos(todos);
    setMessage(`Retrieved ${todos.length} todos`);
  };
  const createTodo = async () => {
    await client.createTodo({ title, completed: false });
    await findAllTodos();
  };
  const toggleTodo = async (todo: any) => {
    await client.updateTodo(todo._id, { completed: !todo.completed });
    await findAllTodos();
  };
  const findTodoById = async (todoId: string) => {
    const todo = await client.findTodoById(todoId);
    setTodos([todo]);
    setMessage(`Retrieved todo ${todoId}`);
  };
  const deleteTodo = async (todoId: string) => {
    await client.deleteTodo(todoId);
    await findAllTodos();
  };
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <button type="button" id="wd-lab6-find-all" onClick={findAllTodos}>
        Find all
      </button>
      <button
        type="button"
        id="wd-lab6-find-completed"
        onClick={findCompletedTodos}
      >
        Find completed
      </button>
      <button type="button" id="wd-lab6-create" onClick={createTodo}>
        Create
      </button>
      <br />
      <input
        id="wd-lab6-todo-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <p>{message}</p>
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo)}
            />
            {todo.title}
            <button type="button" onClick={() => findTodoById(todo._id)}>
              By id
            </button>
            <button type="button" onClick={() => deleteTodo(todo._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
