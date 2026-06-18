'use client';

import { useMemo, useRef, useState } from 'react';
import cadetesData from '@/data/cadetes.json';
import type { Cadete } from '@/lib/types';
import { buscarCadetes, turmaDoNumero } from '@/lib/search';
import { temaTurma } from '@/lib/turma';
import { CadeteCard } from '@/components/CadeteCard';
import {
  IconLupa,
  IconLupaTriste,
  IconX,
} from '@/components/icons/ClubeIcon';

const TODOS_CADETES = cadetesData as Cadete[];

type Status =
  | { kind: 'idle' }
  | { kind: 'found'; cadete: Cadete }
  | { kind: 'multi'; resultados: Cadete[] }
  | { kind: 'empty'; query: string };

export default function Page() {
  const [valor, setValor] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const inputRef = useRef<HTMLInputElement>(null);

  const anoAtual = useMemo(() => new Date().getFullYear(), []);

  function buscar() {
    const resultados = buscarCadetes(valor, TODOS_CADETES);
    if (resultados.length === 0) {
      setStatus({ kind: 'empty', query: valor });
    } else if (resultados.length === 1) {
      setStatus({ kind: 'found', cadete: resultados[0] });
    } else {
      setStatus({ kind: 'multi', resultados });
    }
  }

  function escolher(c: Cadete) {
    setStatus({ kind: 'found', cadete: c });
  }

  function limpar() {
    setValor('');
    setStatus({ kind: 'idle' });
    inputRef.current?.focus();
  }

  return (
    <main className="relative flex min-h-screen flex-col">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0E2138] to-[#1B3A5C]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_70%,#0a1628_100%)]" />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-[50%] bg-white/5 blur-3xl" />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pb-12 pt-16 text-center sm:pt-20">
          <h1 className="text-4xl font-extrabold uppercase tracking-[0.18em] text-afa-paper sm:text-5xl">
            Clubes <span className="text-white">AFA</span>
          </h1>
          <div className="mt-2 h-px w-24 bg-gradient-to-r from-transparent via-white to-transparent" />
          <p className="mt-3 text-sm uppercase tracking-[0.3em] text-afa-steel sm:text-base">
            Consulta de Mensalidades
          </p>
        </div>
      </header>

      {/* Conteúdo */}
      <section className="relative mx-auto w-full max-w-3xl flex-1 px-6 pb-16 sm:pb-24">
        {/* Busca */}
        <div className="mx-auto mt-2 max-w-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              buscar();
            }}
            className="relative"
          >
            <div className="search-shell group relative flex items-center overflow-hidden rounded-xl border border-white/30 bg-white/[0.04] backdrop-blur-md">
              <input
                ref={inputRef}
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                inputMode="numeric"
                autoFocus
                aria-label="Número do cadete"
                placeholder="Digite seu número (ex: 23000)"
                className="flex-1 bg-transparent px-5 py-4 text-lg text-afa-paper placeholder:text-afa-steel/70 focus:outline-none sm:text-xl"
              />
              {valor && (
                <button
                  type="button"
                  onClick={limpar}
                  aria-label="Limpar"
                  className="mr-1 flex h-10 w-10 items-center justify-center rounded-lg text-afa-steel transition hover:bg-white/5 hover:text-afa-paper"
                >
                  <IconX size={18} />
                </button>
              )}
              <button
                type="submit"
                aria-label="Buscar"
                className="m-1 flex h-12 w-12 items-center justify-center rounded-lg bg-white text-afa-bg transition hover:bg-white/85 active:scale-95"
              >
                <IconLupa size={22} />
              </button>
            </div>
          </form>
        </div>

        {/* Resultado */}
        <div className="mt-10">
          {status.kind === 'idle' && (
            <p className="text-center text-sm text-afa-steel">
              Informe seu número de cadete para ver os clubes e o valor mensal.
            </p>
          )}

          {status.kind === 'multi' && (
            <div className="animate-fade-in mx-auto max-w-xl">
              <p className="mb-3 text-center text-sm uppercase tracking-widest text-afa-steel">
                {status.resultados.length} cadetes encontrados — escolha:
              </p>
              <ul className="overflow-hidden rounded-xl border border-white/20 bg-white/[0.03] backdrop-blur-md">
                {status.resultados.map((c, i) => {
                  const t = temaTurma(turmaDoNumero(c.numero));
                  return (
                    <li
                      key={c.numero}
                      style={{ animationDelay: `${i * 60}ms` }}
                      className="animate-fade-up"
                    >
                      <button
                        onClick={() => escolher(c)}
                        className="group relative flex w-full items-center gap-3 border-b border-white/5 py-3 pl-6 pr-5 text-left transition last:border-b-0 hover:bg-white/[0.06]"
                      >
                        <span
                          aria-hidden
                          className="absolute inset-y-0 left-0 w-1"
                          style={{ backgroundColor: t.accent }}
                        />
                        <span
                          aria-hidden
                          className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor: t.accent,
                            boxShadow: `0 0 10px ${t.accentGlow}`,
                          }}
                        />
                        <span className="font-mono text-base font-semibold text-afa-paper">
                          {c.numero}
                        </span>
                        <span className="truncate text-sm text-afa-paper/80">
                          — {c.nome}
                        </span>
                        <span
                          className="ml-auto shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs"
                          style={{ color: t.accentSoft }}
                        >
                          {t.label.replace('TURMA ', '')}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {status.kind === 'found' && <CadeteCard cadete={status.cadete} />}

          {status.kind === 'empty' && (
            <div className="animate-fade-up mx-auto max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-md">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-afa-steel">
                <IconLupaTriste size={28} />
              </div>
              <p className="text-afa-paper/90">
                Número não encontrado. Verifique e tente novamente.
              </p>
              {status.query && (
                <p className="mt-2 font-mono text-sm text-afa-steel">
                  Busca: <span className="text-afa-paper">{status.query}</span>
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/5 bg-[#06101F]">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-2 px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <span className="text-xs uppercase tracking-[0.25em] text-afa-steel">
            Academia da Força Aérea — Pirassununga/SP
          </span>
          <span className="text-xs text-afa-steel/70">© {anoAtual}</span>
        </div>
      </footer>
    </main>
  );
}
