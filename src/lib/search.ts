import type { Cadete } from './types';

/**
 * Normaliza a entrada e retorna um sufixo de 3 dígitos (XXX) e, se houver,
 * o prefixo de turma de 2 dígitos. Aceita "001", "23/001", "23001".
 */
function parseInput(raw: string): { turma: string | null; numero: string | null } {
  const clean = raw.trim().replace(/\s+/g, '');
  if (!clean) return { turma: null, numero: null };

  if (clean.includes('/')) {
    const [t, n] = clean.split('/');
    if (!t || !n) return { turma: null, numero: null };
    return { turma: t.padStart(2, '0'), numero: n.replace(/\D/g, '').padStart(3, '0') };
  }

  const digits = clean.replace(/\D/g, '');
  if (digits.length === 5) {
    return { turma: digits.slice(0, 2), numero: digits.slice(2) };
  }
  if (digits.length <= 3) {
    return { turma: null, numero: digits.padStart(3, '0') };
  }
  // 4 dígitos: assumimos turma de 2 + número de 2 → padroniza
  if (digits.length === 4) {
    return { turma: digits.slice(0, 2), numero: digits.slice(2).padStart(3, '0') };
  }
  return { turma: null, numero: null };
}

export function buscarCadetes(query: string, base: Cadete[]): Cadete[] {
  const { turma, numero } = parseInput(query);
  if (!numero) return [];

  if (turma) {
    const alvo = `${turma}/${numero}`;
    return base.filter((c) => c.numero === alvo);
  }
  // Sem turma: procura sufixo em todas as turmas
  return base.filter((c) => c.numero.endsWith(`/${numero}`));
}

export function turmaDoNumero(numero: string): string {
  const [t] = numero.split('/');
  return t ?? '';
}

export function formatBRL(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
