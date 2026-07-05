import blessed from 'blessed';
import { readTodos, writeTodos } from './storage.js';
import type { Todo } from './types.js';

let selectedIndex = 0;

const getSelectedIndex = (list: blessed.Widgets.ListElement): number => {
  return typeof (list as any).selected === 'number' ? (list as any).selected : selectedIndex;
};

const renderList = (list: blessed.Widgets.ListElement, screen: blessed.Widgets.Screen): void => {
  const todos = readTodos();
  const items = todos.map(t => `${t.done ? '[✓]' : '[ ]'} ${t.id}: ${t.title}`);
  selectedIndex = getSelectedIndex(list);
  list.setItems(items);
  if (items.length > 0) {
    const idx = Math.min(selectedIndex, items.length - 1);
    list.select(idx);
    selectedIndex = idx;
  }
  screen.render();
};

const toggleDone = (list: blessed.Widgets.ListElement, screen: blessed.Widgets.Screen): void => {
  const todos = readTodos();
  const idx = getSelectedIndex(list);
  if (idx < 0 || idx >= todos.length) return;
  todos[idx].done = !todos[idx].done;
  writeTodos(todos);
  renderList(list, screen);
};

const deleteTodo = (list: blessed.Widgets.ListElement, screen: blessed.Widgets.Screen): void => {
  const todos = readTodos();
  const idx = getSelectedIndex(list);
  if (idx < 0 || idx >= todos.length) return;
  todos.splice(idx, 1);
  writeTodos(todos);
  renderList(list, screen);
};

const addTodo = (screen: blessed.Widgets.Screen, list: blessed.Widgets.ListElement): void => {
  const input = blessed.textbox({
    parent: screen,
    bottom: 1,
    left: 2,
    width: '95%',
    height: 3,
    border: { type: 'line' },
    style: { bg: 'black', fg: 'white', border: { fg: 'cyan' } },
    inputOnFocus: true,
  });

  input.setValue('');
  input.focus();
  screen.render();

  input.key('escape', () => {
    input.detach();
    list.focus();
    screen.render();
  });

  input.on('submit', (value: string) => {
    const title = value.trim();
    if (title) {
      const todos = readTodos();
      const maxId = todos.reduce((max, t) => Math.max(max, t.id), 0);
      const todo: Todo = { id: maxId + 1, title, done: false, createdAt: new Date().toISOString() };
      todos.push(todo);
      writeTodos(todos);
    }
    input.detach();
    list.focus();
    renderList(list, screen);
  });
};

export const runTui = (): void => {
  const screen = blessed.screen({ smartCSR: true, fullUnicode: true, title: 'TODO' });

  const title = blessed.text({
    top: 0,
    left: 'center',
    content: '할 일 목록',
    style: { bold: true },
  });

  const list = blessed.list({
    top: 2,
    left: 2,
    width: '95%',
    height: '80%',
    keys: true,
    vi: true,
    mouse: true,
    style: { selected: { bg: 'blue', fg: 'white' }, item: { fg: 'white' } },
    items: [],
  });

  const help = blessed.text({
    bottom: 0,
    left: 'center',
    content: '↑↓ 이동 | Space 완료토글 | a 추가 | d 삭제 | q 종료',
    style: { fg: 'yellow' },
  });

  screen.append(title);
  screen.append(list);
  screen.append(help);

  screen.key('space', () => toggleDone(list, screen));
  screen.key('a', () => addTodo(screen, list));
  screen.key('d', () => deleteTodo(list, screen));
  screen.key('q', () => process.exit(0));

  list.focus();
  renderList(list, screen);
};
