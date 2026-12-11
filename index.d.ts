/** Dígito verificador do Banco do Brasil: "0" a "9" ou "X". */
export type DV = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'X';

/** Calcula o DV de uma agência ou conta (1 a 8 dígitos, sem o DV). */
export function calcular(numero: string | number): DV;

/** Confere se o último caractere é o DV correto. Ex.: validar("1234-3") → true */
export function validar(valor: string | number): boolean;

/** Devolve "numero-DV". Ex.: formatar(1234) → "1234-3" */
export function formatar(numero: string | number): string;
