import { writeFile } from 'fs/promises';

const fileName = process.argv[2];

/**
 * Creates an empty file based on CLI input.
 */ 

async function createEmptyFile(){
  if(!fileName){
    console.error("Please provide a filename!");
    return;
  }
  try{
    writeFile(fileName, "");
  } catch(e){
    console.error(e.message);
  }
}

createEmptyFile();
