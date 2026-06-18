import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(props: IconProps) {
  const { size = 20, ...rest } = props;
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...rest,
  };
}

export function IconHaltere(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12" />
    </svg>
  );
}

export function IconEstrela(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L12 16.4l-5.3 2.7 1.1-5.8L3.5 9.2l5.9-.8L12 3z" />
    </svg>
  );
}

export function IconEscudo(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function IconChimarrao(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M7 10h10v7a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-7z" />
      <path d="M13 10V5a2 2 0 0 1 4 0v2" />
      <path d="M17 13h2a2 2 0 1 1 0 4h-2" />
    </svg>
  );
}

export function IconGlobo(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </svg>
  );
}

export function IconMontanha(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 20l5-9 4 6 3-4 6 7H3z" />
      <circle cx="17" cy="6" r="1.5" />
    </svg>
  );
}

export function IconLivro(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4z" />
      <path d="M20 4h-6a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h6V4z" />
    </svg>
  );
}

export function IconFaixa(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 9h18v6H3z" />
      <path d="M15 9v6M9 9v6" />
    </svg>
  );
}

export function IconNota(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </svg>
  );
}

export function IconXicara(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
      <path d="M17 10h2a2 2 0 1 1 0 4h-2" />
      <path d="M7 4c1 1 1 2 0 3M11 4c1 1 1 2 0 3" />
    </svg>
  );
}

export function IconAlvo(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function IconEngrenagem(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </svg>
  );
}

export function IconPomba(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 14c2-1 4-1 6 0 2 1 4 1 6 0 3-1.5 4-4 4-7-2 1-4 1-6-1-1-1-3-1-4 0-3-1-6 1-7 4l1 4z" />
      <path d="M9 14l-2 5M13 14l1 5" />
    </svg>
  );
}

export function IconGrafico(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 20V8M10 20V4M16 20v-8M22 20H2" />
    </svg>
  );
}

export function IconCifrao(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3v18" />
      <path d="M16 7H10a2.5 2.5 0 0 0 0 5h4a2.5 2.5 0 0 1 0 5H8" />
    </svg>
  );
}

export function IconAviao(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M21 12l-7-1-3-7-2 .5L10 10l-6 1-1 2 6 2 1 5 2 .5L13 16l8-1z" />
    </svg>
  );
}

export function IconCoracao(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
    </svg>
  );
}

export function IconCruz(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M10 3h4v6h6v4h-6v8h-4v-8H4V9h6V3z" />
    </svg>
  );
}

export function IconLupa(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-5-5" />
    </svg>
  );
}

export function IconX(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function IconLupaTriste(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-5-5" />
      <path d="M8.5 13.5c.7-.7 1.7-1 2.5-1s1.8.3 2.5 1" />
      <circle cx="9" cy="9.5" r="0.6" fill="currentColor" />
      <circle cx="13" cy="9.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

const map: Record<string, (p: IconProps) => JSX.Element> = {
  haltere: IconHaltere,
  estrela: IconEstrela,
  escudo: IconEscudo,
  chimarrao: IconChimarrao,
  globo: IconGlobo,
  montanha: IconMontanha,
  livro: IconLivro,
  faixa: IconFaixa,
  nota: IconNota,
  xicara: IconXicara,
  alvo: IconAlvo,
  engrenagem: IconEngrenagem,
  pomba: IconPomba,
  grafico: IconGrafico,
  cifrao: IconCifrao,
  aviao: IconAviao,
  coracao: IconCoracao,
  cruz: IconCruz,
};

export function ClubeIcon({ icone, ...props }: { icone: string } & IconProps) {
  const Cmp = map[icone] ?? IconEstrela;
  return <Cmp {...props} />;
}
