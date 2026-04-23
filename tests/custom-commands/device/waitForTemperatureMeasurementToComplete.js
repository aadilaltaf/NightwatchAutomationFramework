module.exports = {
  async command() {
    browser.waitUntil(async function() {
      const temperature = await browser.getText("#temperatureData"); 
      console.log("Temperature Data:", temperature);
      return temperature.toString().trim() != '-';
    }, 3000);
    browser.pause(4000);
  }
}