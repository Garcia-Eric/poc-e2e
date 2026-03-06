import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

console.log('📊 Analisando resultados dos benchmarks...\n');
console.log('═'.repeat(60));

try {
  // Ler todos os arquivos JSON da pasta test-results
  const files = readdirSync('test-results')
    .filter(file => file.startsWith('benchmark-') && file.endsWith('.json'));

  if (files.length === 0) {
    console.log('❌ Nenhum arquivo de benchmark encontrado em test-results/');
    process.exit(1);
  }

  console.log(`\n📁 Encontrados ${files.length} arquivo(s) de benchmark\n`);

  // Acumular dados por framework
  const frameworkData = {};

  files.forEach(file => {
    const filepath = join('test-results', file);
    const data = JSON.parse(readFileSync(filepath, 'utf-8'));

    data.results.forEach(result => {
      if (!frameworkData[result.framework]) {
        frameworkData[result.framework] = {
          durations: [],
          rssMemory: [],
          heapMemory: []
        };
      }

      frameworkData[result.framework].durations.push(result.testDuration);
      frameworkData[result.framework].rssMemory.push(result.memory.rss);
      frameworkData[result.framework].heapMemory.push(result.memory.heap);
    });
  });

  // Calcular médias
  const averages = Object.keys(frameworkData).map(framework => {
    const data = frameworkData[framework];
    
    const avgDuration = (data.durations.reduce((a, b) => a + b, 0) / data.durations.length).toFixed(2);
    const avgRss = (data.rssMemory.reduce((a, b) => a + b, 0) / data.rssMemory.length).toFixed(2);
    const avgHeap = (data.heapMemory.reduce((a, b) => a + b, 0) / data.heapMemory.length).toFixed(2);

    return {
      framework,
      avgDuration: parseFloat(avgDuration),
      avgRss: parseFloat(avgRss),
      avgHeap: parseFloat(avgHeap),
      executions: data.durations.length
    };
  });

  // Ordenar por tempo de execução
  const sorted = averages.sort((a, b) => a.avgDuration - b.avgDuration);

  console.log('📈 MÉDIA DOS RESULTADOS');
  console.log('═'.repeat(60));
  console.log(`Baseado em ${files.length} execução(ões)\n`);

  sorted.forEach((result, index) => {
    const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '  ';
    console.log(`${medal} ${result.framework.padEnd(15)} ${result.avgDuration}s | ${result.avgRss}MB (Heap: ${result.avgHeap}MB) | ${result.executions} exec.`);
  });

  console.log('═'.repeat(60));
  console.log(`\n🏆 Framework mais rápido (média): ${sorted[0].framework} (${sorted[0].avgDuration}s)`);

} catch (error) {
  console.error('❌ Erro ao analisar benchmarks:', error.message);
  process.exit(1);
}
