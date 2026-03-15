import repl from './repl.js';
import os from 'node:os';

const userHomeDirectory = os.homedir();

process.chdir(userHomeDirectory);

console.log('Welcome to Data Processing CLI!');
console.log(`You are currently in ${process.cwd()}`);
repl();
