export type TurmaTheme = {
  /** "TURMA PRETA" / "TURMA VERMELHA" / ... */
  label: string;
  /** Cor principal usada em bordas, ícones de clube e valor total */
  accent: string;
  /** Variante mais clara — usada em textos sobre fundo escuro */
  accentSoft: string;
  /** Fundo do badge da turma */
  badgeBg: string;
  /** Texto do badge da turma */
  badgeText: string;
  /** Variante translúcida para sombras/glow (rgba) */
  accentGlow: string;
};

const TEMAS: Record<string, TurmaTheme> = {
  '23': {
    label: 'TURMA PRETA',
    accent: '#9CA3AF',
    accentSoft: '#D1D5DB',
    badgeBg: '#0B0B0E',
    badgeText: '#FFFFFF',
    accentGlow: 'rgba(156, 163, 175, 0.4)',
  },
  '24': {
    label: 'TURMA VERMELHA',
    accent: '#DC2626',
    accentSoft: '#F87171',
    badgeBg: '#DC2626',
    badgeText: '#FFFFFF',
    accentGlow: 'rgba(220, 38, 38, 0.45)',
  },
  '25': {
    label: 'TURMA AZUL',
    accent: '#2563EB',
    accentSoft: '#60A5FA',
    badgeBg: '#2563EB',
    badgeText: '#FFFFFF',
    accentGlow: 'rgba(37, 99, 235, 0.45)',
  },
  '26': {
    label: 'TURMA VERDE',
    accent: '#16A34A',
    accentSoft: '#4ADE80',
    badgeBg: '#16A34A',
    badgeText: '#FFFFFF',
    accentGlow: 'rgba(22, 163, 74, 0.45)',
  },
};

const FALLBACK: TurmaTheme = {
  label: 'TURMA',
  accent: '#FFFFFF',
  accentSoft: '#E8ECF1',
  badgeBg: '#FFFFFF',
  badgeText: '#0A1628',
  accentGlow: 'rgba(255, 255, 255, 0.35)',
};

export function temaTurma(turma: string): TurmaTheme {
  const t = TEMAS[turma];
  if (!t) return { ...FALLBACK, label: `TURMA ${turma}` };
  return t;
}
