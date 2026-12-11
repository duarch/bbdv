#!/usr/bin/env node
import { formatar, validar } from '../index.js';

const args = process.argv.slice(2);

if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
  console.log(`Uso:
  bbdv 1234        calcula o DV   → 1234-3
  bbdv 1234-3      confere o DV   → 1234-3 válido`);
  process.exit(args.length === 0 ? 1 : 0);
}

let falhou = false;
for (const arg of args) {
  if (arg.includes('-')) {
    const ok = validar(arg);
    console.log(`${arg} ${ok ? 'válido' : 'inválido'}`);
    if (!ok) falhou = true;
  } else {
    try {
      console.log(formatar(arg));
    } catch (erro) {
      console.error(erro.message);
      falhou = true;
    }
  }
}
process.exit(falhou ? 1 : 0);
