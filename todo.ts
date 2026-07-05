import fs from 'node:fs';
import path from 'node:path';

const DB_PATH = path.join(import.meta.dirname, 'todos.json');

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

function load(): Todo[] {
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    return [];
  }
}

function save(todos: Todo[]): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(todos, null, 2));
}

function add(text: string): void {
  const todos = load();
  const id = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
  todos.push({ id, text, done: false });
  save(todos);
  console.log(`Added: ${id} - ${text}`);
}

function list(): void {
  const todos = load();
  if (todos.length === 0) {
    console.log('No todos.');
    return;
  }
  for (const t of todos) {
    console.log(`${t.done ? '[✓]' : '[ ]'} ${t.id}: ${t.text}`);
  }
}

function done(id: number): void {
  const todos = load();
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    console.log(`Todo #${id} not found.`);
    return;
  }
  todo.done = true;
  save(todos);
  console.log(`Done: ${id} - ${todo.text}`);
}

function remove(id: number): void {
  const todos = load();
  const idx = todos.findIndex(t => t.id === id);
  if (idx === -1) {
    console.log(`Todo #${id} not found.`);
    return;
  }
  const [removed] = todos.splice(idx, 1);
  save(todos);
  console.log(`Removed: ${removed.id} - ${removed.text}`);
}

const [, , cmd, ...args] = process.argv;

switch (cmd) {
  case 'add':
    add(args.join(' '));
    break;
  case 'list':
    list();
    break;
  case 'done':
    done(Number(args[0]));
    break;
  case 'remove':
    remove(Number(args[0]));
    break;
  default:
    console.log('Usage:');
    console.log('  npx tsx todo.ts add <text>');
    console.log('  npx tsx todo.ts list');
    console.log('  npx tsx todo.ts done <id>');
    console.log('  npx tsx todo.ts remove <id>');
}
