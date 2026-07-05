import type { Todo } from './types.js';
import { readTodos, writeTodos } from './storage.js';

export const add = (title: string): void => {
  const todos = readTodos();
  const maxId = todos.reduce((max, t) => Math.max(max, t.id), 0);
  const todo: Todo = {
    id: maxId + 1,
    title,
    done: false,
    createdAt: new Date().toISOString(),
  };
  todos.push(todo);
  writeTodos(todos);
  console.log(`[추가 완료] ID: ${todo.id} - ${todo.title}`);
};

export const list = (): void => {
  const todos = readTodos();
  if (todos.length === 0) {
    console.log('할 일이 없습니다.');
    return;
  }
  for (const todo of todos) {
    const status = todo.done ? '[✓]' : '[ ]';
    console.log(`${status} ${todo.id}: ${todo.title}`);
  }
};

export const done = (id: number): void => {
  const todos = readTodos();
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    console.error(`ID ${id}에 해당하는 할 일이 없습니다.`);
    return;
  }
  todo.done = true;
  writeTodos(todos);
  console.log(`[완료 처리] ID: ${todo.id} - ${todo.title}`);
};

export const remove = (id: number): void => {
  const todos = readTodos();
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) {
    console.error(`ID ${id}에 해당하는 할 일이 없습니다.`);
    return;
  }
  const removed = todos.splice(index, 1)[0];
  writeTodos(todos);
  console.log(`[삭제 완료] ID: ${removed.id} - ${removed.title}`);
};
