const fs = require('fs');

const streamToFile = (readable, filePath) =>
  new Promise((resolve, reject) => {
    const write = fs.createWriteStream(filePath);
    readable.pipe(write);
    readable.on('error', reject);
    write.on('error', reject);
    write.on('finish', resolve);
  });

module.exports = { streamToFile };

