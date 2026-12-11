import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcular, validar, formatar } from '../index.js';

test('calcular: agências', () => {
  assert.equal(calcular('1234'), '3');
  assert.equal(calcular('0001'), '9');
  assert.equal(calcular(1), '9'); // zeros à esquerda não mudam o DV
});

test('calcular: resto 1 vira X e resto 0 vira 0', () => {
  assert.equal(calcular('6'), 'X'); // 6×2 = 12 → resto 1 → X
  assert.equal(calcular('31'), '0'); // 1×2 + 3×3 = 11 → resto 0 → 0
});

test('calcular: aceita pontos e espaços', () => {
  assert.equal(calcular('12.345'), calcular('12345'));
  assert.equal(calcular(' 1234 '), '3');
});

test('calcular: rejeita entrada inválida', () => {
  assert.throws(() => calcular(''), TypeError);
  assert.throws(() => calcular('12a4'), TypeError);
  assert.throws(() => calcular('123456789'), TypeError); // mais de 8 dígitos
  assert.throws(() => calcular(null), TypeError);
});

test('validar', () => {
  assert.equal(validar('1234-3'), true);
  assert.equal(validar('12343'), true);
  assert.equal(validar('0001-9'), true);
  assert.equal(validar('1234-4'), false);
  assert.equal(validar('abc'), false);
  assert.equal(validar(''), false);
});

test('validar: DV X em maiúscula ou minúscula', () => {
  const numero = encontrar('X');
  assert.equal(validar(`${numero}-X`), true);
  assert.equal(validar(`${numero}-x`), true);
});

test('formatar', () => {
  assert.equal(formatar(1234), '1234-3');
  assert.equal(formatar('0001'), '0001-9');
});

/** Acha o primeiro número cujo DV é o esperado (para testar X e 0). */
function encontrar(dv) {
  for (let n = 1; n < 100000; n++) if (calcular(n) === dv) return n;
}
