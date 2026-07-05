import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Todo } from './types.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'data');
const DATA_FILE = join(DATA_DIR, 'todos.json');

const ensureDataDir = (): void => {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
};

export const readTodos = (): Todo[] => {
  try {
    ensureDataDir();
    if (!existsSync(DATA_FILE)) {
      return [];
    }
    const raw = readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw) as Todo[];
  } catch {
    console.error('할 일 목록을 불러오는 중 오류가 발생했습니다.');
    return [];
  }
};

export const writeTodos = (todos: Todo[]): void => {
  try {
    ensureDataDir();
    writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), 'utf-8');
  } catch {
    console.error('할 일 목록을 저장하는 중 오류가 발생했습니다.');
  }
};
