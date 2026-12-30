import { compileCasePackage } from './src/case-package.js';
import { compileToKernelIR } from './src/case-runtime.js';
import { startCase } from './src/simulator/determinism.js';

try {
  const compiled = await compileCasePackage('cases/dh-01');
  console.log('compile OK');
  const ir = compiled.result.ir;
  console.log('IR loaded');
  
  // Try running one test scenario
  const { runDetectiveCaseTest } = await import('./src/simulator/cli.js');
  
  // Just list the scenarios
  const fs = require('fs');
  const dir = './cases/dh-01/tests';
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.yml'));
  console.log('Test files:', files);
  
} catch(e) {
  console.error('ERROR:', e.message);
  console.error(e.stack);
}