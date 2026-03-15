import readline from 'node:readline';
import { handleUP, handleCD, handleLS } from './navigation.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.on('SIGINT', () => {
  console.log('Thank you for using Data Processing CLI!');
  rl.close();
  process.exit(); 
});

const startRepl = () => {
  rl.setPrompt('> ');

  rl.on('line', async (command) => {
    const [cmd, ...args] = command.split(' ');
    const path = args.join(' ');

    switch (cmd) {
      case 'up':
        handleUP();
        break;
      case 'cd':
        if (!path) {
          console.log('Operation failed');
        } else {
          await handleCD(path);
        }
        break;
      case 'ls':
        await handleLS();
        break;
      case '.exit':
        console.log('Thank you for using Data Processing CLI!');
        rl.close();
        return;
      default:
        console.log('Invalid command');
    }

    rl.prompt();
  });

  rl.prompt();
};

export default startRepl;