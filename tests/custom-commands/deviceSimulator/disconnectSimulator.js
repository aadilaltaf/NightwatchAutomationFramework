module.exports = {
  async command() {
      browser
      .useCss()
      .waitForElementVisible('#buttonDisconnect')
      .click('#buttonDisconnect');
      return this;
  }
};