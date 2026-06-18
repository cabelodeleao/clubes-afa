import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const SHEET_URL =
  'https://docs.google.com/spreadsheets/d/1ObUloJIKXQ-ySLZL9fl_ZcranG6j2oyNOLWwkFxQ29w/export?format=csv&gid=1987150646';

const OUT_PATH = resolve(process.cwd(), 'src/data/cadetes.json');

type ClubeInscrito = { nome: string; valor: number };
type Cadete = {
  numero: string;
  nome: string;
  clubes: ClubeInscrito[];
  valorTotal: number;
};

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let cur: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      cur.push(field);
      field = '';
    } else if (c === '\n') {
      cur.push(field);
      rows.push(cur);
      cur = [];
      field = '';
    } else if (c === '\r') {
      // skip
    } else {
      field += c;
    }
  }
  if (field.length > 0 || cur.length > 0) {
    cur.push(field);
    rows.push(cur);
  }
  return rows;
}

async function main() {
  console.log('⏳ Baixando planilha…');
  const res = await fetch(SHEET_URL);
  if (!res.ok) {
    throw new Error(`Falha ao baixar planilha: HTTP ${res.status}`);
  }
  const csv = await res.text();
  const rows = parseCsv(csv);
  console.log(`📄 ${rows.length} linhas (incluindo cabeçalho)`);

  const cadetes = new Map<string, Cadete>();

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const numero = (r[6] || '').trim();
    const nome = (r[7] || '').trim();
    let clube = (r[8] || '').trim();
    const valorStr = (r[9] || '').trim();

    if (!numero || !numero.includes('/')) continue;
    if (nome === '#VALUE!' || !nome) continue;

    // Cadete pode estar marcado como "Nenhum" — guardamos sem clubes
    if (clube === 'Nenhum') {
      if (!cadetes.has(numero)) {
        cadetes.set(numero, { numero, nome, clubes: [], valorTotal: 0 });
      }
      continue;
    }

    if (!clube || clube === '#N/A') continue;

    // Normalização de variantes
    if (clube === 'ESPIRITA') clube = 'ESPÍRITA';

    const valor = valorStr === '' ? 0 : Number(valorStr) || 0;

    if (!cadetes.has(numero)) {
      cadetes.set(numero, { numero, nome, clubes: [], valorTotal: 0 });
    }
    const cad = cadetes.get(numero)!;
    if (!cad.clubes.find((c) => c.nome === clube)) {
      cad.clubes.push({ nome: clube, valor });
      cad.valorTotal += valor;
    }
  }

  const arr = [...cadetes.values()].sort((a, b) => a.numero.localeCompare(b.numero));

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, JSON.stringify(arr, null, 2), 'utf8');

  console.log(`✅ Importados ${arr.length} cadetes`);
  console.log(`📦 Atualizado: ${OUT_PATH}`);
}

main().catch((err) => {
  console.error('❌ Erro:', err);
  process.exit(1);
});
