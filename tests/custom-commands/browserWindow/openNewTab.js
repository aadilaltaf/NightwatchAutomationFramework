module.exports = {
  async command() {
    const previousHandles = await browser.window.getAllHandles();
    (await browser.window.open());
    await browser.waitUntil(async function () {
      const newHandles = await browser.window.getAllHandles();
      if(newHandles.length > previousHandles.length) {
        const newHandle = await browser.window.getHandle();
        console.log("New TAB Created: " + newHandle)
        return newHandle;
      }
    });
  }
};