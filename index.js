require('dotenv').config();
const eventEmitter = require('./sender');

const moneyLimit = process.env.LIMIT;
console.log('Money limit: ', moneyLimit);

function checkTransfer(amount) {
  if (!amount) return true;

  return amount <= moneyLimit;
}

eventEmitter.on('transfer', (amount) => {
  if (checkTransfer(amount)) {
    console.log(`Успешный перевод: ${amount}`);
  } else {
    eventEmitter.emit('fraud-alert', amount)
  }
})

eventEmitter.on('fraud-alert', (amount) => {
  console.log(`[ALARM] Подозрительная активность: ${amount}`);
})

eventEmitter.emit('ready');