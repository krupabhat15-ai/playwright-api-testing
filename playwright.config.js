const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: 'line',
  use: {
    // This hooks our code up to your Postman backend routing context
    extraHTTPHeaders: {
      'Accept': 'application/json',
    },
  },
});
