import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Cómo eliminar tu cuenta — FIADO X',
  description: 'Cómo eliminar tu cuenta de FIADO X, qué se borra y qué no.',
  keywords: null,
  openGraph: null,
  alternates: { canonical: 'https://getposx.app/eliminar-cuenta' },
};

export default function EliminarCuentaPage() {
  return (
    <LegalPage title="Cómo eliminar tu cuenta de FIADO X" updated="1 de enero de 2027">
      <p>
        FIADO X (antes POS X) es una app de GTEAMX7, publicada en Google Play por La Comuna Intl.
        Podés eliminar tu cuenta y tus datos desde la misma app.
      </p>

      <section>
        <h2>Desde la app</h2>
        <ol>
          <li>Abrí FIADO X y entrá con la cuenta de Google que querés eliminar.</li>
          <li>Entrá a Configuración.</li>
          <li>Tocá Eliminar cuenta.</li>
          <li>Marcá la casilla, tocá Eliminar cuenta y confirmá.</li>
        </ol>
        <p>
          El borrado es inmediato y no se puede deshacer. Si querés conservar tus datos, creá antes
          un respaldo.
        </p>
      </section>

      <section>
        <h2>Qué se borra del teléfono</h2>
        <ul>
          <li>Todos los clientes, deudas y abonos de esa cuenta.</li>
          <li>El perfil: tus datos de Google y los de tu negocio.</li>
          <li>El estado guardado de tu plan y las fechas del último respaldo y del primer uso.</li>
          <li>La sesión abierta.</li>
        </ul>
        <p>Si en el teléfono hay otra cuenta de FIADO X, sus datos no se tocan.</p>
      </section>

      <section>
        <h2>Qué no se borra con ese botón</h2>
        <ul>
          <li>
            <strong>Tu suscripción.</strong> Eliminar la cuenta no la cancela. Cancelala en Google
            Play, en Pagos y suscripciones, para que no se siga cobrando.
          </li>
          <li>
            <strong>Tus respaldos, archivos para Excel, reportes y estados de cuenta.</strong> Los que
            ya guardaste, enviaste o compartiste fuera de la app no se borran: siguen donde los
            dejaste. Borralos vos.
          </li>
          <li>
            <strong>Copias temporales y preferencias.</strong> El teléfono puede conservar copias
            temporales de los archivos que compartiste o restauraste, y preferencias como el idioma.
            Se borran al desinstalar la app o al borrar sus datos desde los ajustes de Android.
          </li>
          <li>
            <strong>Lo que ya recibieron Google y RevenueCat.</strong> Son los eventos de uso, los
            informes de errores y el registro de compras que se explican en la{' '}
            <Link href="/privacidad">política de privacidad</Link>.
          </li>
          <li>
            <strong>Los datos de versiones anteriores.</strong> Si usaste la app cuando se llamaba
            POS X, puede haber datos tuyos en el servidor que usaba esa versión.
          </li>
        </ul>
      </section>

      <section>
        <h2>Pedir el borrado sin la app</h2>
        <p>
          Si ya no tenés la app, o querés que borremos los datos que quedaron en esos servicios o en
          el servidor anterior, escribinos por correo o WhatsApp. Indicá el correo de Google que
          usabas en la app para poder encontrar tu cuenta.
        </p>
      </section>

      <section>
        <h2>El respaldo después de eliminar la cuenta</h2>
        <p>
          Un respaldo solo se puede restaurar con la misma cuenta de Google con la que se creó. Si
          volvés a entrar con esa cuenta y tenés el archivo, podés recuperar tus datos. Si no lo
          tenés, no se pueden recuperar.
        </p>
      </section>
    </LegalPage>
  );
}
