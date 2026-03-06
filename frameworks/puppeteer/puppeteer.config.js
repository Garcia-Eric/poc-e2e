/**
 * Configuração do Puppeteer
 */

export default {
  headless: true,
  channel: 'chrome',
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
  ],
  defaultViewport: {
    width: 1280,
    height: 720,
  },
};
