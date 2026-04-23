module.exports = {
  async command() {
    const previousHandles = await browser.window.getAllHandles();
    (await browser.window.open('window'));
    await browser.waitUntil(async function () {
      const newHandles = await browser.window.getAllHandles();
      if(newHandles.length > previousHandles.length) {
        const newHandle = await browser.window.getHandle();
        console.log("New Window Created: " + newHandle)
        return newHandle;
      }
    });
  }
};