import { chromium } from '@playwright/test';
import { MemoryMonitor } from '../../utils/memory.js';

describe('Login no SauceDemo com Playwright', () => {
  let browser;
  let page;
  let memoryMonitor;

  beforeAll(async () => {
    memoryMonitor = new MemoryMonitor();
    browser = await chromium.launch({ headless: true });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  test('deve fazer login com sucesso', async () => {
    console.log('🚀 Playwright - Iniciando teste de login...');
    
    const startTime = performance.now();
    
    await page.goto('https://www.saucedemo.com');
    
    // Preencher credenciais
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    
    // Clicar no botão de login
    await page.click('#login-button');
    
    // Verificar se chegou na página de produtos
    await page.waitForSelector('.inventory_list');
    const url = page.url();
    expect(url).toContain('inventory.html');
    
    const endTime = performance.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.log('✅ Login realizado com sucesso!');
    console.log(`⏱️  Tempo de execução: ${duration}s`);
    memoryMonitor.printMemory();
  });
});
