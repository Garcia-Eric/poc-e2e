import cypress from 'cypress';
import { MemoryMonitor } from '../../utils/memory.js';

describe('Login no SauceDemo com Cypress', () => {
  let memoryMonitor;

  beforeAll(() => {
    memoryMonitor = new MemoryMonitor();
  });

  test('deve fazer login com sucesso', async () => {
    console.log('🚀 Cypress - Iniciando teste de login...');
    
    const startTime = performance.now();
    
    const result = await cypress.run({
      spec: 'frameworks/cypress/login.cy.js',
      configFile: 'frameworks/cypress/cypress.config.js',
      browser: 'chrome',
      headless: true,
      quiet: true
    });
    
    const endTime = performance.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    expect(result.totalFailed).toBe(0);
    
    console.log('✅ Login realizado com sucesso!');
    console.log(`⏱️  Tempo de execução: ${duration}s`);
    memoryMonitor.printMemory();
  });
});
