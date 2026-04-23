module.exports = {
  async command(logEntry) {
    browser.getLog('browser', function(logEntriesArray) {
      if (logEntriesArray.length > 0) {
        // Get the last log entry
        const lastLog = logEntriesArray[logEntriesArray.length - 1];
        console.log('Last log message:');
        console.log('[' + lastLog.level + '] ' + lastLog.timestamp + ' : ' + lastLog.message);

        if (lastLog.message.includes(logEntry)) {
          console.log('Last Console log message matches the expected LogEntry: ' + logEntry);
        } else {
          browser.assert.fail('Last Console log message does not match the expected LogEntry: ' + logEntry);
        }
      } else {
        console.log('No console log messages found.');
      }
    });
  }
}