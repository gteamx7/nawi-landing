import Link from 'next/link';
import Footer from '@/components/Footer';

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div lang="es">
      <header className="legal-header">
        <div className="legal-container">
          <span className="legal-brand">FIADO X</span>
          <nav className="legal-links" aria-label="Páginas legales">
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/eliminar-cuenta">Eliminar cuenta</Link>
          </nav>
        </div>
      </header>
      <main className="legal legal-container">
        <h1>{title}</h1>
        <p className="legal-updated">Última actualización: {updated}</p>
        {children}
        <section>
          <h2>Contacto</h2>
          <p>
            GTEAMX7
            <br />
            Quetzaltenango, Guatemala
            <br />
            Correo: <a href="mailto:gteamx7@gmail.com">gteamx7@gmail.com</a>
            <br />
            WhatsApp:{' '}
            <a href="https://wa.me/50256492397" target="_blank" rel="noopener noreferrer">
              +502 5649 2397
            </a>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
