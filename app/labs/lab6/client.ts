import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const LAB6_API = `${HTTP_SERVER}/lab6`;
const TODOS_API = `${LAB6_API}/todos`;
export const fetchStatus = async () => {
  const { data } = await axios.get(`${LAB6_API}/status`);
  return data;
};
export const findAllTodos = async () => {
  const { data } = await axios.get(TODOS_API);
  return data;
};
export const findCompletedTodos = async () => {
  const { data } = await axios.get(`${TODOS_API}?completed=true`);
  return data;
};
export const findTodoById = async (todoId: string) => {
  const { data } = await axios.get(`${TODOS_API}/${todoId}`);
  return data;
};
export const createTodo = async (todo: { title: string; completed: boolean }) => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};
export const updateTodo = async (todoId: string, updates: { completed: boolean }) => {
  const { data } = await axios.put(`${TODOS_API}/${todoId}`, updates);
  return data;
};
export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};