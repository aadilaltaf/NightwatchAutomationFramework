const fs = require('fs');
const path = require('path');

module.exports = {
  async command(downloadedFileName, verify=true) {
    // const downloadDir = 'D:\\chrome_downloads'; 
    const PROJECT_ROOT = path.resolve(__dirname, '../../../'); 
    const downloadDir = path.join(PROJECT_ROOT, 'downloads');
    const fileName = downloadedFileName; 
    const filePath = path.resolve(downloadDir, fileName);

    const checkFileDownloaded = (filePath, timeout = 10000) => {
      return new Promise((resolve, reject) => {
        const intervalTime = 1000;
        let elapsedTime = 0;

        const checkInterval = setInterval(() => {
          if (fs.existsSync(filePath)) {
            console.log(`File found: ${filePath}`);
            clearInterval(checkInterval);
            resolve(true);
          } else if (elapsedTime >= timeout) {
            console.log(`File not found within timeout: ${filePath}`);
            clearInterval(checkInterval);
            resolve(false);
          } else {
            console.log(`Checking for file: ${filePath}, elapsed time: ${elapsedTime}ms`);
            elapsedTime += intervalTime;
          }
        }, intervalTime);
      });
    };
    try {
      const fileDownloaded = await checkFileDownloaded(filePath);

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