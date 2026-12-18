# bbdv
[![npm](https://img.shields.io/npm/v/@duarch/bbdv)](https://www.npmjs.com/package/@duarch/bbdv)
[![testes](https://img.shields.io/github/actions/workflow/status/duarch/bbdv/ci.yml?branch=main&label=testes)](https://github.com/duarch/bbdv/actions/workflows/ci.yml)
[![licença](https://img.shields.io/npm/l/@duarch/bbdv)](LICENSE)
[![Socket](https://badge.socket.dev/npm/package/@duarch/bbdv)](https://socket.dev/npm/package/@duarch/bbdv)
[![tamanho](https://badgen.net/bundlephobia/minzip/@duarch/bbdv)](https://bundlephobia.com/package/@duarch/bbdv)

Calcula e valida o **dígito verificador (DV)** de agências e contas do **Banco do Brasil**.

Menos de 1KB minificado + gzip, sem dependências ([Bundlephobia](https://bundlephobia.com/package/@duarch/bbdv))

```sh
npm install @duarch/bbdv
```

## Uso

```js
import { calcular, validar, formatar } from '@duarch/bbdv';

calcular('1234');    // '3'
calcular(1);         // '9'
validar('1234-3');   // true
validar('1234-4');   // false
formatar('1234');    // '1234-3'
```

Com CommonJS (Node 20.19+ ou 22.12+):

```js
const { calcular, validar } = require('@duarch/bbdv');
```

### Pela linha de comando

```sh
npx @duarch/bbdv 1234      # 1234-3
npx @duarch/bbdv 1234-3    # 1234-3 válido
```

## API

| Função | Recebe | Retorna |
| --- | --- | --- |
| `calcular(numero)` | agência ou conta **sem** DV (1 a 8 dígitos) | o DV: `'0'`–`'9'` ou `'X'` |
| `validar(valor)` | número **com** DV (`'1234-3'` ou `'12343'`) | `true` / `false` |
| `formatar(numero)` | agência ou conta **sem** DV | `'numero-DV'` |

- O DV é sempre uma **string**, porque pode ser `'X'`.
- Pontos, espaços e hífen são ignorados; o `x` pode ser minúsculo.
- `calcular` e `formatar` lançam `TypeError` para entrada inválida. `validar` nunca lança: só retorna `false`.
- Prefira passar **string**: `calcular(0001)` vira `1` em JS (o DV é o mesmo, mas os zeros somem do `formatar`).

## Como o DV é calculado

Módulo 11, pesos 2 a 9 da direita para a esquerda:

```
Agência 1 2 3 4
Pesos   5 4 3 2
        5+8+9+8 = 30   →   30 % 11 = 8   →   11 − 8 = 3   →   1234-3
```

Resto `0` → DV `0`. Resto `1` → DV `X`.

## Licença

MIT
