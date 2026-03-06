/**
 * Utilitário para salvar resultados do benchmark em JSON
 */
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

/**
 * Salva os resultados do benchmark em um arquivo JSON
 * @param {Array} results - Array com os resultados dos testes
 * @param {Date} startTime - Data/hora de início do benchmark
 */
export function saveBenchmarkResults(results, startTime) {
  try {
    // Criar pasta test-results se não existir
    mkdirSync('test-results', { recursive: true });
    
    // Gerar timestamp no horário local
    const year = startTime.getFullYear();
    const month = String(startTime.getMonth() + 1).padStart(2, '0');
    const day = String(startTime.getDate()).padStart(2, '0');
    const hours = String(startTime.getHours()).padStart(2, '0');
    const minutes = String(startTime.getMinutes()).padStart(2, '0');
    const seconds = String(startTime.getSeconds()).padStart(2, '0');
    
    const timestamp = `${year}-${month}-${day}T${hours}-${minutes}-${seconds}`;
    const filename = `benchmark-${timestamp}.json`;
    const filepath = join('test-results', filename);
    
    // Montar objeto com os dados do benchmark
    const benchmarkData = {
      date: startTime.toLocaleString('pt-BR'),
      results: results,
      summary: {
        totalTests: results.length,
        passed: results.filter(r => r.status === '✅ Sucesso').length,
        failed: results.filter(r => r.status === '❌ Falhou').length
      }
    };
    
    // Salvar arquivo JSON
    writeFileSync(filepath, JSON.stringify(benchmarkData, null, 2));
    
    console.log(`\n💾 Resultados salvos em: ${filepath}`);
    return filepath;
    
  } catch (error) {
    console.error('\n❌ Erro ao salvar resultados:', error.message);
    return null;
  }
}
