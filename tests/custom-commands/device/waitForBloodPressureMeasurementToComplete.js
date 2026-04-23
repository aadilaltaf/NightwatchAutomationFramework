module.exports = {
  async command() {
    browser.waitForElementNotPresent('#heartIcon', 300000);
  }
}