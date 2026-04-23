module.exports = {
  async command() {
      browser.url(browser.globals.DEVICE_SIMULATOR_URL);
      return this;
  }
};