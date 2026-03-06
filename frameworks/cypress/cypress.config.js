import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    specPattern: 'frameworks/cypress/*.cy.js',
    supportFile: false,
    video: false,
    screenshotsFolder: 'cypress-artifacts/screenshots',
    videosFolder: 'cypress-artifacts/videos',
    setupNodeEvents(on) {
      let startTime;
      
      on('task', {
        startMonitoring() {
          startTime = performance.now();
          return null;
        },
        
        async getMetrics() {
          const endTime = performance.now();
          const endMem = process.memoryUsage();
          
          const duration = ((endTime - startTime) / 1000).toFixed(2);
          const rss = (endMem.rss / 1024 / 1024).toFixed(2);
          const heapUsed = (endMem.heapUsed / 1024 / 1024).toFixed(2);
          
          console.log('✅ Login realizado com sucesso!');
          console.log(`⏱️  Tempo de execução: ${duration}s`);
          console.log(`💾 Memória RAM: ${rss}MB (Heap: ${heapUsed}MB)`);
          
          return null;
        },
      });
    },
  },
});
