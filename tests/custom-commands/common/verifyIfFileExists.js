const fs = require('fs');
const path = require('path');

module.exports = {
  async command(fileNameSubstring, verify=true) {
    // const downloadDir = 'D:\\chrome_downloads'; 
    const PROJECT_ROOT = path.resolve(__dirname, '../../../'); 
    const downloadDir = path.join(PROJECT_ROOT, 'downloads');

    const checkFileDownloaded = (downloadDir, timeout = 10000) => {
      return new Promise((resolve, reject) => {
        const intervalTime = 1000;
        let elapsedTime = 0;

        const checkInterval = setInterval(() => {
          fs.readdir(downloadDir, (err, files) => {
            if (err) {
              clearInterval(checkInterval);
              reject(new Error(`Error reading download directory: ${err.message}`));
              return;
            }

            const matchingFiles = files.filter(file => file.includes(fileNameSubstring));
            if (matchingFiles.length > 0) {
              console.log(`File(s) found: ${matchingFiles.join(', ')}`);
              clearInterval(checkInterval);
              resolve(true);
            } else if (elapsedTime >= timeout) {
              console.log(`No files found containing "${fileNameSubstring}" within timeout`);
              clearInterval(checkInterval);
              reject(new Error(`File not downloaded within ${timeout / 1000} seconds`));
            } else {
              console.log(`Checking for files containing "${fileNameSubstring}", elapsed time: ${elapsedTime}ms`);
              elapsedTime += intervalTime;
            }
          });
        }, intervalTime);
      });
    };
    try {
      const fileDownloaded = await checkFileDownloaded(downloadDir);

      if (verify) {
        this.assert.ok(fileDownloaded, 'File was downloaded successfully');
      } else {
        this.assert.ok(!fileDownloaded, 'File was not downloaded');
      }
    } catch (error) {
      this.assert.fail(error.message);
    }
  }
}