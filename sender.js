const EventEmitter = require('events');

const eventEmitter = new EventEmitter();

function sendMoney() {
  const amount = Math.floor(Math.random() * 200000);

  eventEmitter.emit('transfer', amount);
}

eventEmitter.once('ready', () => {
  console.log('Ready!');

  setInterval(sendMoney, 500);
})

module.exports = eventEmitter;