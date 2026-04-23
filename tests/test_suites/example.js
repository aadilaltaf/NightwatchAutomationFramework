const createRoom = require('../api/createRoom.js');
const getJwtToken = require('../api/getJwtToken.js');

describe('bugs_to_fixes_e2e', function() {
  this.skipTestcasesOnFail = false;
  beforeEach(async (browser, done) => {
    const jwtToken = await getJwtToken();
    const token = await createRoom(jwtToken, "practitioner");
    browser.globals.token = token;
    await browser.window.maximize();
    browser.cookies.deleteAll(function () {
      console.log("All cookies deleted successfully");
    });
    done();
  });
  afterEach(async (browser, done) => {
    await browser.end();
    done();
  });

  it('device_stuck_when_disconnected_during_measurement', async function (browser) {
    // let practitionerOnboarding = browser.page.room_long_stepper();
    // let url =
    //   browser.launch_url +
    //   "/room?t=" +
    //   browser.globals.token +
    //   "&enableSimulatorLink";

    // await practitionerOnboarding
    //   .navigate(url)
    //   .completePractitionerOnboarding({});
    // await practitionerOnboarding.getQRCodeURL().then((qrCodeUrl) => {
    //   console.log("QR Code URL:", qrCodeUrl);
    //   browser.globals.qrCodeUrl = qrCodeUrl.toString();
    // });
    // await browser.browserWindow.openNewTab();
    // await browser.deviceSimulator.setUrl();
    // await browser.deviceSimulator.connectSimulator(browser.globals.qrCodeUrl);
    // await browser.browserWindow.toggleTab();
    // await browser.common.verifyPractitionerConnected();
    
    // let idlePage = browser.page.idle_page();
    // await idlePage.startTemperature();
    // await idlePage.checkIfThermometerStarted();
    // await browser.browserWindow.toggleTab();
    // await browser.deviceSimulator.disconnectSimulator();
    // await browser.browserWindow.toggleTab();
    // await browser.common.verifyIdlePageIsDisplayed();
    // await browser.end();

  });
  
});


