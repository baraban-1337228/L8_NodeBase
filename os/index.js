const os = require('os');
require('dotenv').config({ override: false });

const BYTES_IN_GB = 1024 ** 3;
const MIN_REQUIRED_MEMORY_GB = 4;

function getSystemInfo() {
  const freeMemoryGB = (os.freemem() / BYTES_IN_GB).toFixed(2);

  console.log('Инфа');
  console.log('Платформа:', os.platform());
  console.log('Свободная память:', `${freeMemoryGB} GB`);
  console.log('Главная директория:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Сетевые интерфейсы:', os.networkInterfaces());
}

function isMemoryMoreThan4GB() {
  return os.freemem() > MIN_REQUIRED_MEMORY_GB * BYTES_IN_GB;
}

function checkAccessAndShowInfo() {
  if (process.env.MODE === 'admin') {
    getSystemInfo();
  } else {
    console.log('Доступ запрещен текущий режим не admin.');
  }
}

module.exports = {
  getSystemInfo,
  isMemoryMoreThan4GB,
  checkAccessAndShowInfo,
};
