const bcrypt = require('bcrypt');

const PASSWORDS_COUNT = 13;
const SALT_ROUNDS = 10;

async function benchmarkPasswordHashing() {
  const passwords = Array.from({ length: PASSWORDS_COUNT }, (_, i) => `secret_password_${i + 1}`);

  const tasks = passwords.map(async (password, index) => {
    const startTime = performance.now();
    await bcrypt.hash(password, SALT_ROUNDS);
    const duration = (performance.now() - startTime).toFixed(2);

    console.log(`Пароль #${index + 1} зашифрован за ${duration} мс`);
  });

  await Promise.all(tasks);
}

benchmarkPasswordHashing();