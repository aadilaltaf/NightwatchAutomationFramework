const fs = require('fs');
const path = require('path');

module.exports = {
  async command(fileNameSubstring, callback) {
    const PROJECT_ROOT = path.resolve(__dirname, '../../../'); 
    const downloadDir = path.join(PROJECT_ROOT, 'downloads');

    try {
      fs.readdir(downloadDir, (err, files) => {
        if (err) {
          return callback(new Error(`Error reading download directory: ${err.message}`));
        }
  
        const matchingFiles = files.filter(file => file.includes(fileNameSubstring));
  
        if (matchingFiles.length === 0) {
          console.log(`No files found containing "${fileNameSubstring}"`);
          return callback(null, false);
        }
  
        matchingFiles.forEach(file => {
          const filePath = path.join(downloadDir, file);
          fs.unlink(filePath, err => {
            if (err) {
              return callback(new Error(`Error deleting file "${file}": ${err.message}`));
            }
            console.log(`Deleted file: ${filePath}`);
          });
        });
  
        callback(null, true);
      });
    } catch (err) {
      console.error(`Error deleting file ${fileNameSubstring}: ${err.message}`);
      if (typeof callback === 'function') {
        callback.call(this, err, null);
      }
    }
    return this; 
  }
};