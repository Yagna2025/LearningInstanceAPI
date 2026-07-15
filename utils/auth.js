require("dotenv").config();

function getToken() {
  if (!process.env.TOKEN) {
    throw new Error("TOKEN not found in .env");
  }

  return process.env.TOKEN;
}

module.exports = { getToken };
