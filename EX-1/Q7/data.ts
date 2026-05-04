
import { readFile } from 'fs/promises';

/**
 * Reads and logs file contents asynchronously
 * @param {string} path - The path to file.
 *
 */ 

async function readMyFile(path: string){
  try {
    const contents = await readFile(path, { encoding: 'utf-8'});
    console.log(contents);
  } catch (e){
    console.error(e.message);
  }
}

readMyFile('./data.txt')
