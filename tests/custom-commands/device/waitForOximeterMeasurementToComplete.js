module.exports = {
  async command() {
    browser.waitUntil(async function() {
      const spo2Measurement = await browser.getText("#spo2Measurement"); 
      console.log("Spo2 Measurement:", spo2Measurement);
      return spo2Measurement.toString().trim() != '-';
    }, 4000);
    browser.pause(5000);
  }
}