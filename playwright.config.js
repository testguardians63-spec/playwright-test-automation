const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "./tests",
  reporter: [
    ["html", { outputFolder: "reports/html", open: "never" }],
    ["json", { outputFile: "reports/results.json" }]
  ],
  use: {
    headless: true,
    screenshot: "on",
    video: "retain-on-failure"
  },
  timeout: 30000,
});
