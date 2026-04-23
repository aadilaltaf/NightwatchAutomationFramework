const axios = require('axios');


async function getJwtToken() {
  try {
    const headers = {
      "Content-Type": "application/json",
    };
    const bodyParams = {
      grant_type: "client_credentials",
      audience: "http://xyz-api",
      client_id: process.env.CLIENT_ID,
      client_secret: process.env.CLIENT_SECRET,
    };

    const response = await axios.post(
      browser.globals.VUE_APP_API_URL + "/oauth/token",
      bodyParams,
      { headers: headers }
    );
    const authorizationToken = response.data.token_type + ' ' + response.data.access_token;
    return authorizationToken;
  } catch (error) {
    console.error("Error retrieving JWT token:", error);
    throw error;
  }
}
module.exports = getJwtToken;
