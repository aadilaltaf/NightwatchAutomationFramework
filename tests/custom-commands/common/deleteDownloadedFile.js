const fs = require('fs');
const path = require('path');

module.exports = {
  async command(fileName, callback) {
    const PROJECT_ROOT = path.resolve(__dirname, '../../../'); 
    const downloadDir = path.join(PROJECT_ROOT, 'downloads');
    const filePath = path.resolve(downloadDir, fileName);

    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log(`File ${filePath} deleted successfully.`);
        if (typeof callback === 'function') {
          callback.call(this, null, true);
        }
      } else {
        console.log(`File ${filePath} does not exist.`);
        if (typeof callback === 'function') {
          callback.call(this, null, false);
        }
      }
    } catch (err) {
      console.error(`Error deleting file ${filePath}: ${err.message}`);
      if (typeof callback === 'function') {
        callback.call(this, err, null);
      }
    }
    return this; 
  }
};