require('dotenv').config({ override: false });
const { checkAccessAndShowInfo, isMemoryMoreThan4GB } = require('./os/index');
console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP_NUMBER);
console.log('Номер по списку:', process.env.LIST_NUMBER);
console.log('Текущий режим работы (MODE):', process.env.MODE);

console.log('Свободной памяти больше 4 ГБ:', isMemoryMoreThan4GB());
checkAccessAndShowInfo();
