/**
 * bbdv — dígito verificador (DV) de agências e contas do Banco do Brasil.
 *
 * Regra (módulo 11): da direita para a esquerda, cada dígito é multiplicado
 * por pesos 2, 3, 4… 9. Soma-se tudo e tira-se o resto da divisão por 11.
 *   resto 0 → DV "0"
 *   resto 1 → DV "X"
 *   demais  → DV = 11 - resto
 */

const MAX_DIGITOS = 8;

/** Remove espaços, pontos e hífens e põe o X em maiúscula. */
const limpar = (valor) => String(valor).replace(/[\s.\-]/g, '').toUpperCase();

/**
 * Calcula o DV de uma agência ou conta.
 * @param {string | number} numero Agência ou conta, sem o DV. Ex.: "1234", 1234, "12.345".
 * @returns {string} O DV: "0" a "9" ou "X".
 * @throws {TypeError} Se não for um número com 1 a 8 dígitos.
 */
export function calcular(numero) {
  const digitos = limpar(numero);
  if (!/^\d+$/.test(digitos) || digitos.length > MAX_DIGITOS) {
    throw new TypeError(
      `bbdv: esperado um número com 1 a ${MAX_DIGITOS} dígitos, recebido ${JSON.stringify(numero)}`
    );
  }

  let soma = 0;
  for (let i = 0; i < digitos.length; i++) {
    const digito = Number(digitos[digitos.length - 1 - i]);
    soma += digito * (i + 2);
  }

  const resto = soma % 11;
  if (resto === 0) return '0';
  if (resto === 1) return 'X';
  return String(11 - resto);
}

/**
 * Confere se o DV de uma agência ou conta está correto.
 * O último caractere é tratado como o DV. Nunca lança erro: entrada inválida retorna false.
 * @param {string | number} valor Número com DV. Ex.: "1234-3", "12343", "0001-9".
 * @returns {boolean}
 */
export function validar(valor) {
  const s = limpar(valor);
  if (!/^\d{1,8}[\dX]$/.test(s)) return false;
  return calcular(s.slice(0, -1)) === s.slice(-1);
}

/**
 * Devolve o número já com o DV, no formato "numero-DV".
 * @param {string | number} numero Agência ou conta, sem o DV.
 * @returns {string} Ex.: formatar(1234) → "1234-3"
 */
export function formatar(numero) {
  return `${limpar(numero)}-${calcular(numero)}`;
}
