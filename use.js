const path = require('path');
const { fetchData } = require('./modules/fetchData');
const { sortStringsIgnoreSpaces } = require('./modules/sortStrings');
const { createDirAsync, writeFileAsync } = require('./modules/fileSystem');

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';

async function run() {
  const { data: users, error } = await fetchData(USERS_API_URL);

  const sortedUsers = [...users].sort((a, b) =>
    a.name.replace(/\s+/g, '').localeCompare(b.name.replace(/\s+/g, ''))
  );

  const sortedNames = sortStringsIgnoreSpaces(users.map((user) => user.name));
  const emails = sortedUsers.map((user) => user.email);

  const usersDir = path.join(__dirname, 'users');
  await createDirAsync(usersDir);

  await writeFileAsync(path.join(usersDir, 'names.txt'), sortedNames.join('\n'));
  await writeFileAsync(path.join(usersDir, 'emails.txt'), emails.join('\n'));

  console.log('Файлы names.txt и emails.txt созданы.');
}

run();
