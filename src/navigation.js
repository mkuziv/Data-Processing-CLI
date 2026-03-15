import path from "node:path";
import os from "node:os";
import fs from "node:fs/promises";


const sortArr = (arr) => {
  return arr.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
}


const handleUP = () => {
  const currentDirectory = process.cwd();
  const userHomeDirectory = os.homedir();

  if (currentDirectory === userHomeDirectory) {
    return;
  }
  const parentDirectory = path.dirname(currentDirectory);

  process.chdir(parentDirectory);
  console.log(`You are now in ${process.cwd()}`);
};

const handleCD = async (inputPath) => {
  const cdPath = path.isAbsolute(inputPath)
    ? inputPath
    : path.join(process.cwd(), inputPath);
  console.log("cdPath", cdPath);

  try {
    const stats = await fs.stat(cdPath);

    if (!stats.isDirectory()) {
      console.log("Operation failed");
      return;
    }

    process.chdir(cdPath);
    console.log(`You are now in ${process.cwd()}`);
  } catch (err) {
    console.log("Operation failed");
  }
};
const handleLS = async () => {
  const currentFolderPath = process.cwd();
  const files = await fs.readdir(currentFolderPath, { withFileTypes: true });
  const lsFolders = [];
  const lsFiles = [];

  for (let file of files) {
    if (file.isDirectory()) {
      lsFolders.push(`${file.name} [folder]`);
    } else {
      lsFiles.push(`${file.name} [file]`);
    }
  }
  sortArr(lsFolders).forEach(item => console.log(item));
  sortArr(lsFiles).forEach(item => console.log(item));
  console.log(`You are now in ${process.cwd()}`);
};


export { handleUP, handleCD, handleLS };
