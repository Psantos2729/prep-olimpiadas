#!/usr/bin/env node
// Uso: npm run hash -- M00-E01 "2^10"  →  imprime el answerHash para el JSON del problema.
import { answerHash, canonical } from '../src/lib/answer.ts';

const [id, answer] = process.argv.slice(2);
if (!id || answer === undefined) {
  console.error('Uso: npm run hash -- <id del problema> <respuesta>');
  process.exit(1);
}
console.log(`${canonical(answer)} → ${await answerHash(id, answer)}`);
