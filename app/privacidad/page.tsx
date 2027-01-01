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
    <LegalPage title="Política de privacidad de FIADO X" updated="1 de enero de 2027">
      <p>
        FIADO X (antes POS X) es una app de GTEAMX7, publicada en Google Play por La Comuna Intl,
        para anotar lo que te deben tus clientes. Esta página explica qué datos usa la app, dónde quedan y cómo borrarlos.
      </p>

      <section>
        <h2>En resumen</h2>
        <ul>
          <li>Tus clientes, deudas y abonos se guardan en tu teléfono. No los enviamos a un servidor nuestro.</li>
          <li>La app usa servicios de Google y de RevenueCat para el inicio de sesión, las estadísticas de uso, los errores, los mensajes que podamos enviarte y la suscripción.</li>
          <li>La app no muestra anuncios y no vendemos tus datos.</li>
        </ul>
      </section>

      <section>
        <h2>Qué queda en tu teléfono</h2>
        <ul>
          <li>
            <strong>Tus clientes:</strong> nombre y, si los agregás, teléfono, correo, dirección,
            número de identificación fiscal y límite de fiado.
          </li>
          <li>
            <strong>Tus deudas y abonos:</strong> montos, fechas, descripción, forma de pago y notas,
            y la fecha en que abriste WhatsApp por última vez para cobrar cada deuda. Las deudas y
            los abonos que anulás no se borran: quedan marcados como anulados. Una deuda corregida
            queda con los datos nuevos y la fecha de la corrección.
          </li>
          <li>
            <strong>Tu perfil:</strong> los datos de tu cuenta de Google (identificador, nombre, correo
            y dirección de la foto) y los de tu negocio (nombre, tipo de negocio, país, moneda,
            idioma y, si los escribís, teléfono, dirección, número fiscal y datos de pago: banco, número de cuenta y
            titular).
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
          error. Si falla la programación de un aviso de cobros, la app le informa el tipo de error
          y en qué parte del código ocurrió, sin el texto del aviso ni datos de tus clientes.
        </p>

        <h3>Firebase Cloud Messaging</h3>
        <p>
          Asigna un identificador a la instalación para poder enviarte mensajes. Los avisos de
          cobros no pasan por este servicio. Podés no dar el permiso de notificaciones y la app
          funciona igual.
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
          Cuando tocás un recordatorio, un recibo o un estado de cuenta, o escribís a soporte, la
          app abre WhatsApp con el mensaje ya escrito. Vos elegís a qué cliente. Nada se envía hasta
          que vos lo mandás desde WhatsApp.
        </p>
        <ul>
          <li>
            <strong>Recordatorio:</strong> el teléfono y el nombre de tu cliente, lo que debe, la
            fecha de vencimiento si tiene y, si los cargaste, tus datos de pago.
          </li>
          <li>
            <strong>Recibo:</strong> el teléfono y el nombre de tu cliente, lo que pagó, la fecha, lo
            que le queda por pagar y el nombre de tu negocio.
          </li>
          <li>
            <strong>Estado de cuenta:</strong> el teléfono y el nombre de tu cliente, sus deudas
            pendientes con fechas, saldos y la descripción de cada una, el total, el nombre de tu
            negocio y, si los cargaste, tus datos de pago.
          </li>
          <li>
            <strong>Mensaje a soporte:</strong> tu nombre y el de tu negocio.
          </li>
        </ul>
      </section>

      <section>
        <h2>Estado de cuenta en PDF</h2>
        <p>
          La app crea el archivo en tu teléfono, sin internet. Lleva lo mismo que el estado de cuenta
          por WhatsApp, menos el teléfono de tu cliente, y suma el monto de cada deuda y sus abonos con
          la forma de pago. Se abre el menú de compartir del teléfono y vos elegís a quién mandarlo y con qué app. No
          tiene contraseña. En el teléfono queda una copia temporal, que se reemplaza al crear otro.
        </p>
      </section>

      <section>
        <h2>Reportes en PDF y CSV</h2>
        <p>
          La app crea los reportes en tu teléfono, sin internet. El PDF y el CSV llevan nombres de tus
          clientes y montos. El CSV lleva también la descripción de las deudas y las notas de los
          abonos. Se abre el menú de compartir del teléfono y vos elegís a quién enviarlos. Nosotros no
          recibimos una copia.
        </p>
      </section>

      <section>
        <h2>Contactos, avisos y bloqueo</h2>

        <h3>Contactos</h3>
        <p>
          Podés escribir los datos de un cliente o elegirlo de tus contactos. Lo elegís en el
          selector del teléfono y la app recibe solo el nombre y el número de ese contacto. No pide
          acceso a tu agenda ni ve los demás.
        </p>

        <h3>Avisos de cobros</h3>
        <p>
          Se programan en tu teléfono, sin pasar por un servidor. Dicen cuántos cobros vencen ese
          día, cuántos están vencidos o que hace días que no entrás. No llevan nombres ni montos.
          Los podés apagar en Configuración.
        </p>

        <h3>Bloqueo de la app</h3>
        <p>
          Si lo activás, el que comprueba tu huella, tu cara o tu PIN es el teléfono. La app solo
          recibe si la comprobación salió bien o no: no ve ni guarda tu huella, tu cara ni tu PIN.
        </p>
      </section>

      <section>
        <h2>El respaldo</h2>
        <p>
          El respaldo es un archivo que creás vos y que guardás o enviás donde elijas. Contiene tus
          clientes con su límite de fiado, tus deudas y abonos, también los anulados y corregidos, la
          fecha del último cobro, el nombre de los clientes que borraste y los datos de tu negocio,
          incluida tu cuenta bancaria si la cargaste. No tiene contraseña: quien tenga el archivo
          puede leerlo. Nosotros no recibimos una copia. Los archivos para Excel tampoco
          tienen contraseña.
        </p>
      </section>

      <section>
        <h2>Cómo borrar tus datos</h2>
        <p>
          Cuando borrás un cliente, se borran su teléfono, correo, dirección y número fiscal. Quedan su nombre y su límite de fiado, junto con el historial de sus deudas y
          abonos. Los respaldos que hiciste antes conservan todos sus datos.
        </p>
        <p>
          Para borrar todo, eliminá la cuenta.{' '}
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
