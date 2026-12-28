import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          FIADO X, por La Comuna Intl · Technology accessible to everyone ·{' '}
          <a href="mailto:gteamx7@gmail.com">Contact</a> ·{' '}
          <a href="https://wa.me/50256492397" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>{' '}
          · <Link href="/privacidad">Privacidad</Link> ·{' '}
          <Link href="/eliminar-cuenta">Eliminar cuenta</Link>
        </p>
        <p className="footer-made">Made in Guatemala 🇬🇹 · For the world 🌍</p>
      </div>
    </footer>
  );
}
