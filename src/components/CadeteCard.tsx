import type { CSSProperties } from 'react';
import Image from 'next/image';
import type { Cadete, ClubeInfo } from '@/lib/types';
import { ClubeIcon } from './icons/ClubeIcon';
import { formatBRL, turmaDoNumero } from '@/lib/search';
import { temaTurma } from '@/lib/turma';
import clubesData from '@/data/clubes.json';

const clubesMap = new Map<string, ClubeInfo>(
  (clubesData as ClubeInfo[]).map((c) => [c.nome, c])
);

const ESQUADRAO: Record<string, { imagem: string; nome: string }> = {
  '23': { imagem: '/turma-preta.png', nome: 'ATHOS' },
  '24': { imagem: '/turma-vermelha.png', nome: 'UIRAÇU' },
  '25': { imagem: '/turma-azul.png', nome: 'PERSEU' },
  '26': { imagem: '/turma-verde.png', nome: 'DRAKON' },
};

function isGratuito(nome: string, valor: number): boolean {
  return valor === 0 || nome === 'ACC' || nome === 'GRUPO CATÓLICO';
}

type CSSVarStyle = CSSProperties & {
  '--accent'?: string;
  '--accent-soft'?: string;
  '--accent-glow'?: string;
};

export function CadeteCard({ cadete }: { cadete: Cadete }) {
  const turma = turmaDoNumero(cadete.numero);
  const tema = temaTurma(turma);
  const esquadrao = ESQUADRAO[turma];

  const articleStyle: CSSVarStyle = {
    '--accent': tema.accent,
    '--accent-soft': tema.accentSoft,
    '--accent-glow': tema.accentGlow,
    borderColor: `color-mix(in srgb, ${tema.accent} 45%, transparent)`,
    boxShadow: `0 30px 80px -20px ${tema.accentGlow}, 0 10px 30px rgba(0,0,0,0.55)`,
  };

  return (
    <article
      style={articleStyle}
      className="cadete-card animate-fade-up relative mx-auto max-w-xl rounded-2xl border bg-white/5 p-6 backdrop-blur-md sm:p-8"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(to right, transparent, ${tema.accent}, transparent)`,
        }}
      />

      {esquadrao && (
        <div className="mb-6 flex flex-col items-center gap-2">
          <Image
            src={esquadrao.imagem}
            alt={`Bolacha do Esquadrão ${esquadrao.nome}`}
            width={120}
            height={120}
            className="animate-bolacha-in rounded-full"
            style={{
              border: `3px solid ${tema.accent}`,
              boxShadow: `0 0 18px ${tema.accentGlow}, 0 0 36px ${tema.accentGlow}`,
            }}
          />
          <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: tema.accentSoft }}
          >
            Esquadrão {esquadrao.nome}
          </p>
        </div>
      )}

      <header className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div
            className="mb-2 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] shadow-[0_0_18px_var(--accent-glow)]"
            style={{
              backgroundColor: tema.badgeBg,
              color: tema.badgeText,
              borderColor: tema.accent,
              borderWidth: 1,
              borderStyle: 'solid',
            }}
          >
            {tema.label}
          </div>
          <h2 className="font-mono text-3xl font-bold text-afa-paper sm:text-4xl">
            {cadete.numero}
          </h2>
          <p className="mt-1 text-lg text-afa-paper/90 sm:text-xl">{cadete.nome}</p>
        </div>
      </header>

      {cadete.clubes.length === 0 ? (
        <p className="rounded-lg border border-white/10 bg-white/5 p-4 text-center text-afa-steel">
          Nenhum clube cadastrado
        </p>
      ) : (
        <>
          <ul className="space-y-2">
            {cadete.clubes.map((c, i) => {
              const info = clubesMap.get(c.nome);
              const gratis = isGratuito(c.nome, c.valor);
              const liStyle: CSSVarStyle = {
                '--accent': tema.accent,
                '--accent-glow': tema.accentGlow,
                animationDelay: `${300 + i * 90}ms`,
              };
              return (
                <li
                  key={c.nome}
                  style={liStyle}
                  className="club-item animate-fade-up flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.03] px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-white/5"
                      style={{
                        color: tema.accentSoft,
                        borderColor: `color-mix(in srgb, ${tema.accent} 40%, transparent)`,
                      }}
                    >
                      <ClubeIcon icone={info?.icone ?? 'estrela'} size={18} />
                    </span>
                    <span className="truncate text-sm font-medium uppercase tracking-wide text-afa-paper sm:text-base">
                      {c.nome}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-sm font-semibold sm:text-base ${
                      gratis ? 'text-emerald-400' : 'text-afa-paper/90'
                    }`}
                  >
                    {gratis ? 'Gratuito' : `R$ ${formatBRL(c.valor)}`}
                  </span>
                </li>
              );
            })}
          </ul>

          <div
            className="my-6 h-px"
            style={{
              background: `linear-gradient(to right, transparent, ${tema.accent}, transparent)`,
              opacity: 0.55,
            }}
          />

          <div
            className="animate-fade-up flex items-center justify-between gap-4 rounded-xl border px-5 py-4"
            style={{
              backgroundColor: `color-mix(in srgb, ${tema.accent} 12%, transparent)`,
              borderColor: `color-mix(in srgb, ${tema.accent} 45%, transparent)`,
              animationDelay: `${300 + cadete.clubes.length * 90 + 80}ms`,
            }}
          >
            <span
              className="text-xs font-semibold uppercase tracking-[0.22em] sm:text-sm"
              style={{ color: tema.accentSoft }}
            >
              Valor Total Mensal
            </span>
            <span
              className="font-mono text-2xl font-bold sm:text-3xl"
              style={{ color: tema.accentSoft }}
            >
              R$ {formatBRL(cadete.valorTotal)}
            </span>
          </div>
        </>
      )}
    </article>
  );
}
