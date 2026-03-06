/**
 * Configuração do Selenium WebDriver
 */
import chrome from 'selenium-webdriver/chrome.js';

export function getChromeOptions() {
  const options = new chrome.Options();
  
  // Modo headless
  options.addArguments('--headless=new');
  
  // Otimizações
  options.addArguments('--no-sandbox');
  options.addArguments('--disable-dev-shm-usage');
  options.addArguments('--disable-gpu');
  
  // Suprimir logs de erro
  options.addArguments('--log-level=3');
  options.addArguments('--silent');
  options.excludeSwitches('enable-logging');
  
  // Tamanho da janela
  options.addArguments('--window-size=1280,720');
  
  return options;
}

export default {
  browser: 'chrome',
  timeout: 30000,
};
