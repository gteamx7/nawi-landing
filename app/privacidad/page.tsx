import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Política de privacidad — FIADO X',
  description:
    'Qué datos guarda FIADO X en tu teléfono, qué recibe cada servicio y cómo borrarlos.',
  keywords: null,
  openGraph: null,
  alternates: { canonical: 'https://getposx.app/privacidad' },
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad de FIADO X" updated="28 de diciembre de 2026">
      <p>
        FIADO X (antes POS X) es una app de GTEAMX7, publicada en Google Play por La Comuna Intl,
        para anotar lo que te deben tus clientes. Esta página explica qué datos usa la app, dónde quedan y cómo borrarlos.
      </p>

      <section>
        <h2>En resumen</h2>
        <ul>
          <li>Tus clientes, deudas y abonos se guardan en tu teléfono. No los enviamos a un servidor nuestro.</li>
          <li>La app usa servicios de Google y de RevenueCat para el inicio de sesión, las estadísticas de uso, los errores, los avisos y la suscripción.</li>
          <li>La app no muestra anuncios y no vendemos tus datos.</li>
        </ul>
      </section>

      <section>
        <h2>Qué queda en tu teléfono</h2>
        <ul>
          <li>
            <strong>Tus clientes:</strong> nombre y, si los escribís, teléfono, correo, dirección y
            número de identificación fiscal.
          </li>
          <li>
            <strong>Tus deudas y abonos:</strong> montos, fechas, descripción, forma de pago y notas.
          </li>
          <li>
            <strong>Tu perfil:</strong> los datos de tu cuenta de Google (identificador, nombre, correo
            y dirección de la foto) y los de tu negocio (nombre, país, moneda, idioma y, si los
            escribís, teléfono, dirección y número fiscal).
          </li>
          <li>
            <strong>Datos de la app:</strong> estado de tu plan, fechas del primer uso y del
            último respaldo, preferencias y contadores de uso.
          </li>
        </ul>
        <p>
          La copia de seguridad automática de Android está desactivada para esta app. Si desinstalás
          la app o perdés el teléfono sin tener un respaldo, no podemos recuperar tus datos.
        </p>
      </section>

      <section>
        <h2>Qué recibe cada servicio</h2>

        <h3>Inicio de sesión con Google</h3>
        <p>
          Google confirma quién sos y le entrega a la app tu identificador, nombre, correo y la
          dirección de tu foto. Se usan para separar los datos de cada cuenta en el teléfono.
        </p>

        <h3>Google Analytics para Firebase</h3>
        <p>
          Recibe eventos de uso: registro, inicio y fin de la configuración inicial, cliente creado,
          deuda creada, abono registrado, recordatorio abierto, respaldo creado, respaldo restaurado,
          apertura de la pantalla de Pro e inicio de una suscripción, con su precio y moneda. La app no
          le envía el identificador de tu cuenta de Google, tu nombre ni tu correo. Las versiones
          anteriores a la 1.4.1 sí le enviaban ese identificador al registrarte. Además, el servicio recoge por su cuenta el identificador de publicidad del teléfono, un
          identificador de la instalación, el modelo, el sistema, el idioma, la versión de la app y
          una ubicación aproximada. Lo usamos para saber cómo se usa la app. Los eventos no llevan los
          nombres, teléfonos, montos ni textos de tus clientes y deudas.
        </p>

        <h3>Firebase Crashlytics</h3>
        <p>
          Cuando la app falla, recibe el detalle técnico del error, el modelo y estado del teléfono,
          la versión de la app y un identificador de la instalación. Lo usamos para corregir fallos.
          La app no le agrega tu nombre ni tu correo, pero el detalle puede incluir el texto del
          error.
        </p>

        <h3>Firebase Cloud Messaging</h3>
        <p>
          Asigna un identificador a la instalación para poder enviarte avisos. Podés no dar el
          permiso de notificaciones y la app funciona igual.
        </p>

        <h3>RevenueCat y Google Play</h3>
        <p>
          Google Play cobra la suscripción; nosotros no vemos ni guardamos los datos de tu tarjeta.
          RevenueCat recibe el identificador de tu cuenta de Google, tus compras de la app y datos
          técnicos del teléfono, para saber si tenés Pro. No le enviamos tu nombre ni tu correo.
          Recibe datos aunque uses el plan gratis, porque la app le consulta tu plan.
        </p>

        <h3>WhatsApp</h3>
        <p>
          Cuando tocás un recordatorio o escribís a soporte, la app abre WhatsApp con el mensaje ya
          escrito. Un recordatorio lleva el teléfono y el nombre de tu cliente y lo que debe; un
          mensaje a soporte lleva tu nombre y el de tu negocio. Nada se envía hasta que vos lo mandás
          desde WhatsApp.
        </p>
      </section>

      <section>
        <h2>El respaldo</h2>
        <p>
          El respaldo es un archivo que creás vos y que guardás o enviás donde elijas. Contiene tus
          clientes, deudas, abonos y los datos de tu negocio. No tiene contraseña: quien tenga el
          archivo puede leerlo. Nosotros no recibimos una copia. Los archivos para Excel tampoco
          tienen contraseña.
        </p>
      </section>

      <section>
        <h2>Cómo borrar tus datos</h2>
        <p>
          En la app, entrá a Configuración y tocá Eliminar cuenta. El borrado en el teléfono es
          inmediato. Lo que ya recibieron Google y RevenueCat, y los respaldos que hayas guardado, no
          se borran con ese botón. En{' '}
          <Link href="/eliminar-cuenta">Cómo eliminar tu cuenta</Link> explicamos cada caso y cómo
          pedirnos el resto.
        </p>
      </section>

      <section>
        <h2>Si usaste una versión anterior</h2>
        <p>
          Cuando la app se llamaba POS X, guardaba la cuenta y los datos del negocio en un servidor.
          La versión actual no usa ese servidor. Si tuviste una cuenta en esa versión, podés pedirnos
          que borremos esos datos.
        </p>
      </section>

      <section>
        <h2>Permisos</h2>
        <p>
          La app pide permiso para mostrar notificaciones. No pide acceso a tu cámara, micrófono,
          contactos, fotos ni ubicación.
        </p>
      </section>

      <section>
        <h2>Menores de edad</h2>
        <p>FIADO X es una herramienta para negocios, pensada para personas adultas.</p>
      </section>

      <section>
        <h2>Cambios</h2>
        <p>Si esta política cambia, publicamos la versión nueva en esta página con su fecha.</p>
      </section>
    </LegalPage>
  );
}
