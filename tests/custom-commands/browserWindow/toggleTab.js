module.exports = {
  async command() {
    const originalWindow = await browser.window.getHandle();
    const allWindows = await browser.window.getAllHandles();
    for (const windowHandle of allWindows) {
      if (windowHandle !== originalWindow) {
        await browser.window.switchTo(windowHandle);
        break;
      }
    }
    const currentWindow = await browser.window.getHandle();
    await browser.assert.notEqual(currentWindow, originalWindow);
    return this;
  }
}