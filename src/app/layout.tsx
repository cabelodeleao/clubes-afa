import type { Metadata } from 'next';
import './globals.css';
import { DottedSurface } from '@/components/DottedSurface';

export const metadata: Metadata = {
  title: 'Clubes AFA — Consulta de Mensalidades',
  description:
    'Consulta de mensalidades dos clubes da Academia da Força Aérea — Pirassununga/SP.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="relative min-h-screen bg-afa-bg text-afa-paper antialiased">
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(27,58,92,0.55),_transparent_55%)]" />
        </div>
        <DottedSurface />
        {children}
      </body>
    </html>
  );
}
