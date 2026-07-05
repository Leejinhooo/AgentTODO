import { add, list, done, remove } from './commands.js';
import { runTui } from './ui.js';

const showUsage = (): void => {
  console.log(`사용법:
  tsx src/index.ts add <할 일>
  tsx src/index.ts list
  tsx src/index.ts done <id>
  tsx src/index.ts remove <id>`);
};

const main = (): void => {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    runTui();
    return;
  }

  const command = args[0];

  switch (command) {
    case 'add': {
      const title = args.slice(1).join(' ');
      if (!title) {
        console.error('할 일을 입력하세요.');
        return;
      }
      add(title);
      break;
    }
    case 'list':
      list();
      break;
    case 'done': {
      const id = Number(args[1]);
      if (Number.isNaN(id)) {
        console.error('ID를 입력하세요.');
        return;
      }
      done(id);
      break;
    }
    case 'remove': {
      const id = Number(args[1]);
      if (Number.isNaN(id)) {
        console.error('ID를 입력하세요.');
        return;
      }
      remove(id);
      break;
    }
    default:
      showUsage();
      break;
  }
};

main();
