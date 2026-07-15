require("dotenv").config();

module.exports = {
  testDir: "./tests",

  use: {
    baseURL: process.env.BASE_URL,
    headless: false,
  },

  reporter: [["html"]],
};
