import { Builder, By, until } from 'selenium-webdriver';
import { MemoryMonitor } from '../../utils/memory.js';
import config, { getChromeOptions } from './selenium.config.js';

describe('Login no SauceDemo com Selenium', () => {
  let driver;
  let memoryMonitor;

  beforeAll(async () => {
    memoryMonitor = new MemoryMonitor();
    driver = await new Builder()
      .forBrowser(config.browser)
      .setChromeOptions(getChromeOptions())
      .build();
  });

  afterAll(async () => {
    await driver.quit();
  });

  test('deve fazer login com sucesso', async () => {
    console.log('🚀 Selenium - Iniciando teste de login...');
    
    const startTime = performance.now();
    
    await driver.get('https://www.saucedemo.com');
    
    // Preencher credenciais
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    
    // Clicar no botão de login
    await driver.findElement(By.id('login-button')).click();
    
    // Aguardar elemento da página de produtos
    await driver.wait(until.elementLocated(By.className('inventory_list')), 5000);
    
    const endTime = performance.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.log('✅ Login realizado com sucesso!');
    
    // Verificar URL
    const currentUrl = await driver.getCurrentUrl();
    expect(currentUrl).toContain('inventory.html');
    console.log('✅ Redirecionado para página de produtos');
    
    console.log(`⏱️  Tempo de execução: ${duration}s`);
    memoryMonitor.printMemory();
  });
});
