/** Keep managed browser defaults unless an explicit Chromium executable is supplied. */
export const launchBrowser = async (browserType, options = {}) => {
  const executablePath = browserType.name() === 'chromium' ? process.env.MATHJSLAB_BROWSER_EXECUTABLE : undefined;
  const launchOptions = { ...options, ...(executablePath ? { executablePath } : {}) };
  const browser = await browserType.launch(launchOptions);
  console.log(JSON.stringify({ browser: browserType.name(), version: browser.version(), executablePath: launchOptions.executablePath ?? 'playwright-managed' }));
  return browser;
};
