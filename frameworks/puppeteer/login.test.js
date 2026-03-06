import puppeteer from 'puppeteer';
import { MemoryMonitor } from '../../utils/memory.js';
import config from './puppeteer.config.js';

describe('Login no SauceDemo com Puppeteer', () => {
  let browser;
  let page;
  let memoryMonitor;

  beforeAll(async () => {
    memoryMonitor = new MemoryMonitor();
    browser = await puppeteer.launch(config);
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  test('deve fazer login com sucesso', async () => {
    console.log('🚀 Puppeteer - Iniciando teste de login...');
    
    const startTime = performance.now();
    
    await page.goto('https://www.saucedemo.com');
    
    // Preencher credenciais
    await page.type('#user-name', 'standard_user');
    await page.type('#password', 'secret_sauce');
    
    // Clicar no botão de login
    await page.click('#login-button');
    
    // Aguardar navegação
    await page.waitForSelector('.inventory_list', { timeout: 5000 });
    
    const endTime = performance.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.log('✅ Login realizado com sucesso!');
    
    // Verificar URL
    const currentUrl = page.url();
    expect(currentUrl).toContain('inventory.html');
    console.log('✅ Redirecionado para página de produtos');
    
    console.log(`⏱️  Tempo de execução: ${duration}s`);
    memoryMonitor.printMemory();
  });
});
