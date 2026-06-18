import type { Metadata } from 'next';
import './globals.css';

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
          <div className="stars stars-1" />
          <div className="stars stars-2" />
          <div className="stars stars-3" />
          <div className="glow-particles particles-slow" />
          <div className="glow-particles particles-fast" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(27,58,92,0.55),_transparent_55%)]" />
        </div>
        {children}
      </body>
    </html>
  );
}
