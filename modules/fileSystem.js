const fs = require('fs');
const fsPromises = require('fs/promises');
const path = require('path');

const IGNORED_ENTRIES = new Set([
  'node_modules',
  '.git',
  '.gitignore',
  'package.json',
  'package-lock.json',
  'modules',
  'os',
  'index.js',
  'use.js',
  'bcryptTest.js',
]);

const isIgnored = (name) => IGNORED_ENTRIES.has(name) || name.startsWith('.env');
const sanitizeText = (text) => text.replace(/[0-9]/g, '').toLowerCase();

const writeFileSync = (filePath, data) => fs.writeFileSync(filePath, data, 'utf-8');
const writeFileAsync = (filePath, data) => fsPromises.writeFile(filePath, data, 'utf-8');

const readFileSync = (filePath) => fs.readFileSync(filePath, 'utf-8');
const readFileAsync = (filePath) => fsPromises.readFile(filePath, 'utf-8');

const updateFileSync = (filePath, newData) => writeFileSync(filePath, newData);
const updateFileAsync = (filePath, newData) => writeFileAsync(filePath, newData);

const clearFileSync = (filePath) => writeFileSync(filePath, '');
const clearFileAsync = (filePath) => writeFileAsync(filePath, '');

const cleanFileNoiseSync = (filePath) => {
  const cleaned = sanitizeText(readFileSync(filePath));
  writeFileSync(filePath, cleaned);
};

const cleanFileNoiseAsync = async (filePath) => {
  const content = await readFileAsync(filePath);
  await writeFileAsync(filePath, sanitizeText(content));
};

const copyFileSync = (sourcePath, destPath) => fs.copyFileSync(sourcePath, destPath);
const copyFileAsync = (sourcePath, destPath) => fsPromises.copyFile(sourcePath, destPath);

const createDirSync = (dirPath) => fs.mkdirSync(dirPath, { recursive: true });
const createDirAsync = (dirPath) => fsPromises.mkdir(dirPath, { recursive: true });

const deleteDirSync = (dirPath) => fs.rmSync(dirPath, { recursive: true, force: true });
const deleteDirAsync = (dirPath) => fsPromises.rm(dirPath, { recursive: true, force: true });

function getAllFilePathsSync(rootDir = process.cwd(), filePaths = []) {
  for (const entry of fs.readdirSync(rootDir)) {
    if (isIgnored(entry)) continue;

    const fullPath = path.join(rootDir, entry);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFilePathsSync(fullPath, filePaths);
    } else {
      filePaths.push(fullPath);
    }
  }
  return filePaths;
}

async function getAllFilePathsAsync(rootDir = process.cwd(), filePaths = []) {
  const entries = await fsPromises.readdir(rootDir);
  for (const entry of entries) {
    if (isIgnored(entry)) continue;

    const fullPath = path.join(rootDir, entry);
    const stats = await fsPromises.stat(fullPath);
    if (stats.isDirectory()) {
      await getAllFilePathsAsync(fullPath, filePaths);
    } else {
      filePaths.push(fullPath);
    }
  }
  return filePaths;
}

function cleanProjectSync(rootDir = process.cwd()) {
  for (const entry of fs.readdirSync(rootDir)) {
    if (isIgnored(entry)) continue;
    fs.rmSync(path.join(rootDir, entry), { recursive: true, force: true });
  }
}

async function cleanProjectAsync(rootDir = process.cwd()) {
  const entries = await fsPromises.readdir(rootDir);
  for (const entry of entries) {
    if (isIgnored(entry)) continue;
    await fsPromises.rm(path.join(rootDir, entry), { recursive: true, force: true });
  }
}

module.exports = {
  writeFileSync,
  writeFileAsync,
  readFileSync,
  readFileAsync,
  updateFileSync,
  updateFileAsync,
  clearFileSync,
  clearFileAsync,
  cleanFileNoiseSync,
  cleanFileNoiseAsync,
  copyFileSync,
  copyFileAsync,
  createDirSync,
  createDirAsync,
  deleteDirSync,
  deleteDirAsync,
  getAllFilePathsSync,
  getAllFilePathsAsync,
  cleanProjectSync,
  cleanProjectAsync,
};
