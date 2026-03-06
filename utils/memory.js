/**
 * Utilitário para medir consumo de memória RAM
 */

export class MemoryMonitor {
  constructor() {
    this.startMem = process.memoryUsage();
  }

  /**
   * Calcula e retorna métricas de memória
   */
  getMemoryMetrics() {
    const endMem = process.memoryUsage();

    return {
      rss: (endMem.rss / 1024 / 1024).toFixed(2), // MB
      heapUsed: (endMem.heapUsed / 1024 / 1024).toFixed(2), // MB
      rssDiff: ((endMem.rss - this.startMem.rss) / 1024 / 1024).toFixed(2), // MB
      heapDiff: ((endMem.heapUsed - this.startMem.heapUsed) / 1024 / 1024).toFixed(2) // MB
    };
  }

  /**
   * Exibe métricas de memória no console
   */
  printMemory() {
    const mem = this.getMemoryMetrics();
    console.log(`💾 Memória RAM: ${mem.rss}MB (Heap: ${mem.heapUsed}MB)`);
  }
}
