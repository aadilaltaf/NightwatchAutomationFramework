module.exports = {
  async command(qrCodeUrl) {
      browser
      .useCss()
      .waitForElementVisible('#inputUrl')
      .setValue('#inputUrl', qrCodeUrl)
      .waitForElementVisible('#buttonConnect')
      .click('#buttonConnect');
      return this;
  }
};