import { exec } from 'child_process';
import { promisify } from 'util';
import { saveBenchmarkResults } from './utils/saveResults.js';

const execAsync = promisify(exec);

const frameworks = [
  { name: 'Selenium', command: 'npm run test:selenium' },
  { name: 'Playwright', command: 'npm run test:playwright' },
  { name: 'Cypress', command: 'npm run test:cypress' },
  { name: 'Puppeteer', command: 'npm run test:puppeteer' }
];

console.log('🏁 Iniciando benchmark de frameworks E2E\n');
console.log('═'.repeat(60));

const results = [];
const benchmarkStartTime = new Date();

for (const framework of frameworks) {
  console.log(`\n📊 Testando ${framework.name}...`);
  console.log('─'.repeat(60));
  
  const startTime = performance.now();
  
  try {
    const { stdout, stderr } = await execAsync(framework.command);
    const endTime = performance.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.log(stdout);
    if (stderr) console.error(stderr);
    
    results.push({
      framework: framework.name,
      duration: parseFloat(duration),
      stdout: stdout,
      status: '✅ Sucesso'
    });
    
  } catch (error) {
    const endTime = performance.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.error(error.stdout || error.message);
    
    results.push({
      framework: framework.name,
      duration: parseFloat(duration),
      stdout: error.stdout || '',
      status: '❌ Falhou'
    });
  }
}

// Exibir resumo
console.log('═'.repeat(60));
console.log('📈 RESUMO DO BENCHMARK');
console.log('═'.repeat(60));

// Extrair métricas dos resultados
const resultsWithMetrics = results.map(result => {
  // Tentar extrair tempo, memória RSS e heap do stdout capturado
  const timeMatch = result.stdout?.match(/Tempo de execução: ([\d.]+)s/);
  const memMatch = result.stdout?.match(/Memória RAM: ([\d.]+)MB \(Heap: ([\d.]+)MB\)/);
  
  return {
    framework: result.framework,
    testDuration: timeMatch ? parseFloat(timeMatch[1]) : 0,
    memory: {
      rss: memMatch ? parseFloat(memMatch[1]) : 0,
      heap: memMatch ? parseFloat(memMatch[2]) : 0
    },
    status: result.status
  };
});

// Ordenar por tempo de teste
const sortedResults = [...resultsWithMetrics].sort((a, b) => a.testDuration - b.testDuration);

sortedResults.forEach((result, index) => {
  const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '  ';
  console.log(`${medal} ${result.framework.padEnd(15)} ${result.testDuration}s | ${result.memory.rss}MB | ${result.status}`);
});

console.log('═'.repeat(60));

// Framework mais rápido
const fastest = sortedResults[0];
console.log(`\n🏆 Framework mais rápido: ${fastest.framework} (${fastest.testDuration}s)`);

// Salvar resultados em arquivo JSON
saveBenchmarkResults(sortedResults, benchmarkStartTime);
