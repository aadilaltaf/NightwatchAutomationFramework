module.exports = {
  async command(tabHandle) {
    const oldTab = await browser.window.getHandle();
    await browser.window.switchTo(tabHandle);
    await browser.assert.notEqual(oldTab.toString().trim(), tabHandle.toString().trim());
    return this;
  }
}