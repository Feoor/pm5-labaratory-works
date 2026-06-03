const fs = require('fs');
const path = require('path');

// 1-3
// const stream = fs.createReadStream(path.join(__dirname, 'data.txt'), {
//   encoding: 'utf8',
//   highWaterMark: 512 // 512B
// });
// const wordToFind = 'Vivamus';
// let wordIndex = 0;
//
// stream.on('data', chunk => {
//   const foundWordIndex = chunk.indexOf(wordToFind);
//
//   if (foundWordIndex !== -1) {
//     wordIndex += foundWordIndex;
//
//     setTimeout(() => stream.resume(), 3000);
//     stream.pause();
//
//     console.log(`Found "${wordToFind}" at index ${wordIndex}`);
//   } else {
//     wordIndex += chunk.length;
//   }
// })
//
// stream.on('end', () => {
//   console.log('Finished');
// })

// 4
// const stream = fs.createWriteStream(path.join(__dirname, 'output.txt'), { flags: 'a' });
//
// stream.write(Date.now().toString() + '\n');
// stream.write('data 1\n');
// stream.write('some data\n');
// stream.write('another data\n');
//
// stream.end();

// 5
const readStream = fs.createReadStream(path.join(__dirname, 'data.txt'), 'utf8');
const writeStream = fs.createWriteStream(path.join(__dirname, 'data_copy.txt'), 'utf8');

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log('Finished copying file');
})