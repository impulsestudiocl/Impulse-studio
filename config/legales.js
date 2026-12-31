/* =====================================================================
   PÁGINAS LEGALES · /condiciones/ y /privacidad/
   Después de editar: node herramientas/generar.js

   PENDIENTE: revisión de los fundadores y, si es posible, de un abogado.
   Puntos por revisar, uno por uno, en PENDIENTES.md.

   - Los precios, los alcances de cada servicio y las mantenciones NO se
     escriben aquí: se leen de config/precios.js para que siempre coincidan.
     bloque: 'planes', 'servicios' y 'mantenciones' los insertan.
   - Las preguntas frecuentes (config/contenido.js) son el resumen de esto.
   - Cada párrafo es { es, en }. En listas: { lista: [ { es, en }, … ] }.
   - fecha: cuándo cambió el contenido (se muestra arriba de la página).
   ===================================================================== */
window.IMPULSE = window.IMPULSE || {};

IMPULSE.legales = {
  condiciones: {
    ruta: 'condiciones',
    fecha: '2026-12-30',
    titulo: { es: 'Condiciones comerciales', en: 'Terms of service' },
    descripcion: {
      es: 'Cómo trabajamos en Impulse Studio: pago en dos mitades, plazos por escrito, rondas de cambios, garantía técnica de 60 días y qué incluye cada servicio.',
      en: 'How we work at Impulse Studio: payment in two halves, written deadlines, revision rounds, 60-day technical warranty and what each service includes.'
    },
    intro: {
      es: 'Lo que acordamos contigo antes de empezar, explicado en simple. Tu cotización trae el detalle de tu proyecto.',
      en: 'What we agree with you before we start, in plain words. Your quote has the details of your project.'
    },
    secciones: [
      { id: 'cotizacion', titulo: { es: 'Tu cotización', en: 'Your quote' }, texto: [
        { es: 'Todo trabajo parte con una cotización por escrito. Ahí queda qué incluye, el precio final, la fecha de entrega y cuántas rondas de cambios tienes. Empezamos cuando la apruebas.', en: 'Every job starts with a written quote. It states what is included, the final price, the delivery date and how many revision rounds you have. We start once you approve it.' },
        { es: 'La que armas en el sitio recibe un número y te llega por correo con un enlace para volver a verla. Antes de empezar la completamos contigo, con el alcance y la fecha.', en: 'The one you build on the site gets a number and reaches you by email with a link to see it again. Before starting we complete it with you, with the scope and the date.' }
      ] },
      { id: 'pago', titulo: { es: 'Precio y forma de pago', en: 'Price and payment' }, texto: [
        { es: 'El precio publicado es el total que pagas, en pesos chilenos. Los valores que dicen «desde» son estimados: te damos el precio final por escrito antes de empezar.', en: 'The published price is the total you pay, in Chilean pesos. Prices that say «from» are estimates: we give you the final price in writing before starting.' },
        { es: 'El total se paga en dos mitades:', en: 'The total is paid in two halves:' },
        { lista: [
          { es: 'la primera, para comenzar;', en: 'the first, to start;' },
          { es: 'la segunda, por transferencia, cuando apruebas el resultado y antes de la entrega definitiva.', en: 'the second, by bank transfer, when you approve the result and before final delivery.' }
        ] },
        { es: 'La mantención mensual, si la contratas, se paga aparte.', en: 'Monthly maintenance, if you hire it, is paid separately.' },
        { es: 'Cuando el pago en línea está disponible, puedes pagar la primera mitad con Webpay desde la página de tu cotización. El cobro lo hace Transbank en su propio sitio y ahí mismo ves el comprobante.', en: 'When online payment is available, you can pay the first half with Webpay from your quote page. Transbank takes the payment on its own site and you see the receipt right after.' }
      ] },
      { id: 'plazos', titulo: { es: 'Plazos', en: 'Deadlines' }, texto: [
        { lista: [
          { es: 'Impulse Landing: 3 días hábiles.', en: 'Impulse Landing: 3 business days.' },
          { es: 'Impulse Negocio: 5 días hábiles.', en: 'Impulse Business: 5 business days.' },
          { es: 'Impulse Prime: 7 días hábiles.', en: 'Impulse Prime: 7 business days.' }
        ] },
        { es: 'El plazo corre desde que pagas la primera mitad y nos mandas todo tu material: textos, fotos, logo y accesos. La fecha queda por escrito en tu cotización, también cuando sumas extras. Debes tener permiso para usar ese material.', en: 'The time runs from when you pay the first half and send us all your material: texts, photos, logo and access details. The date is written in your quote, also when you add extras. You must have permission to use that material.' }
      ] },
      { id: 'cambios', titulo: { es: 'Rondas de cambios', en: 'Revision rounds' }, texto: [
        { lista: [
          { es: 'Impulse Landing: 2 rondas.', en: 'Impulse Landing: 2 rounds.' },
          { es: 'Impulse Negocio: 3 rondas.', en: 'Impulse Business: 3 rounds.' },
          { es: 'Impulse Prime: 4 rondas.', en: 'Impulse Prime: 4 rounds.' }
        ] },
        { es: 'Una ronda es una lista con todos los ajustes que quieres hacer sobre lo que te mostramos. Las funciones nuevas, o los cambios que pasen de esas rondas, se cotizan aparte y solo se hacen si los apruebas.', en: 'A round is one list with all the changes you want to make to what we showed you. New features, or changes beyond those rounds, are quoted separately and only made if you approve them.' }
      ] },
      { id: 'dominio', titulo: { es: 'Dominio y hosting', en: 'Domain and hosting' }, texto: [
        { es: 'Los planes incluyen el dominio y el hosting del primer año, según el alcance que contrates. El dominio queda registrado a tu nombre.', en: 'Plans include the domain and hosting for the first year, according to the scope you hire. The domain is registered in your name.' },
        { es: 'Después del primer año se renuevan y ese costo lo pagas tú. Te decimos cuánto es antes de contratar. Si en ese momento tienes la mantención Media o Completa, la renovación va incluida.', en: 'After the first year they are renewed and you pay that cost. We tell you how much it is before you sign up. If you have Standard or Full maintenance at that time, renewal is included.' }
      ] },
      { id: 'entrega', titulo: { es: 'Entrega, propiedad y accesos', en: 'Delivery, ownership and access' }, texto: [
        { es: 'Cuando apruebas el resultado y pagas la segunda mitad, te entregamos el sitio, el desarrollo hecho especialmente para ti y todos los accesos.', en: 'When you approve the result and pay the second half, we hand over the site, the work made especially for you and all the access details.' },
        { es: 'Impulse Studio conserva sus herramientas y piezas reutilizables, y puede usarlas en otros proyectos. Tu sitio puede seguir usándolas sin pagar más. Las tipografías, programas y servicios de terceros mantienen sus propias licencias.', en: 'Impulse Studio keeps its tools and reusable pieces, and may use them in other projects. Your site can keep using them at no extra cost. Third-party fonts, software and services keep their own licences.' }
      ] },
      { id: 'logo-gratis', titulo: { es: 'Logo gratis de lanzamiento', en: 'Free launch logo' }, texto: [
        { es: 'El logo básico es gratis para los primeros 5 clientes que contraten Impulse Negocio o Impulse Prime. A cambio nos das permiso para mostrar tu página como parte de nuestro trabajo y grabas un video corto con tu opinión real, sea cual sea. En Impulse Landing el logo básico cuesta $10.000.', en: 'The basic logo is free for the first 5 clients who hire Impulse Business or Impulse Prime. In exchange, you give us permission to show your website as part of our work and record a short video with your honest opinion, whatever it is. With Impulse Landing the basic logo costs CLP 10,000.' },
        { es: 'Al confirmar tu cotización te decimos si todavía quedan cupos.', en: 'When we confirm your quote, we tell you whether there are places left.' }
      ] },
      { id: 'garantia', titulo: { es: 'Garantía técnica de 60 días', en: '60-day technical warranty' }, texto: [
        { es: 'Durante 60 días corridos desde la entrega corregimos sin costo los errores de nuestro desarrollo:', en: 'For 60 calendar days after delivery we fix, at no cost, the errors in our development:' },
        { lista: [
          { es: 'botones que no funcionan;', en: 'buttons that do not work;' },
          { es: 'formularios que fallan;', en: 'forms that fail;' },
          { es: 'partes que no se ven bien en celular, tablet o computador;', en: 'parts that do not display properly on phone, tablet or computer;' },
          { es: 'funciones incluidas en tu cotización que no hacen lo que deben.', en: 'features included in your quote that do not do what they should.' }
        ] },
        { es: 'No cubre funciones nuevas, cambios de diseño pedidos después de la entrega ni problemas causados por modificaciones que no hicimos nosotros. Esta garantía se suma a los derechos que te da la ley: no los reemplaza ni los limita.', en: 'It does not cover new features, design changes requested after delivery, or problems caused by modifications we did not make. This warranty adds to the rights the law gives you: it does not replace or limit them.' }
      ] },
      { id: 'mantencion', titulo: { es: 'Mantención mensual', en: 'Monthly maintenance' }, texto: [
        { es: 'Es opcional y sin permanencia: la sumas y la terminas cuando quieras.', en: 'It is optional and has no minimum term: add it and stop it whenever you like.' },
        { bloque: 'mantenciones' },
        { es: 'El tiempo que no uses en el mes no se acumula. Lo nuevo, o lo que pase de ese tiempo, se cotiza aparte. No es soporte ilimitado ni atención las 24 horas.', en: 'Time you do not use in a month does not roll over. Anything new, or beyond that time, is quoted separately. It is not unlimited support or 24-hour service.' }
      ] },
      { id: 'externos', titulo: { es: 'Costos de otras empresas', en: 'Costs from other companies' }, texto: [
        { es: 'Webpay, las empresas de despacho, la inteligencia artificial y otros servicios externos cobran sus propias tarifas, y se las pagas directo a ellos. Antes de empezar te decimos cuáles necesita tu proyecto.', en: 'Webpay, couriers, artificial intelligence and other external services charge their own rates, which you pay directly to them. Before starting, we tell you which ones your project needs.' }
      ] },
      { id: 'cancelacion', titulo: { es: 'Si decides cancelar', en: 'If you decide to cancel' }, texto: [
        { es: 'Pagas solo la parte del trabajo que ya está hecha y los gastos que hayas autorizado, como el dominio. Si pagaste más que eso, te devolvemos la diferencia.', en: 'You pay only for the part of the work already done and any costs you authorised, such as the domain. If you paid more than that, we refund the difference.' }
      ] },
      { id: 'retracto', titulo: { es: 'Derecho a retracto', en: 'Right of withdrawal' }, texto: [
        { es: 'Si contratas a distancia, por ejemplo por la web, WhatsApp o correo, puedes arrepentirte dentro de los 10 días siguientes a la contratación, siempre que todavía no hayamos empezado el trabajo. Te avisamos por escrito el día en que empezamos. Para ejercerlo, escríbenos y te devolvemos lo que pagaste.', en: 'If you hire us remotely, for example through the website, WhatsApp or email, you can change your mind within 10 days of signing up, as long as we have not started the work yet. We tell you in writing the day we start. To use this right, write to us and we refund what you paid.' }
      ] },
      { id: 'derechos', titulo: { es: 'Tus derechos', en: 'Your rights' }, texto: [
        { es: 'Nada de lo que dice esta página limita los derechos que te da la ley chilena, incluida la Ley 19.496 sobre protección de los derechos de los consumidores.', en: 'Nothing on this page limits the rights Chilean law gives you, including Law 19.496 on consumer protection.' }
      ] },
      { id: 'planes', titulo: { es: 'Qué incluye cada plan', en: 'What each plan includes' }, texto: [
        { bloque: 'planes' }
      ] },
      { id: 'servicios', titulo: { es: 'Qué incluye cada servicio adicional', en: 'What each add-on includes' }, texto: [
        { bloque: 'servicios' }
      ] }
    ]
  },

  privacidad: {
    ruta: 'privacidad',
    fecha: '2026-12-30',
    titulo: { es: 'Política de privacidad', en: 'Privacy policy' },
    descripcion: {
      es: 'Qué datos guarda Impulse Studio cuando nos escribes, para qué los usamos, qué empresas nos ayudan a procesarlos y cómo pedir que los borremos.',
      en: 'What data Impulse Studio keeps when you write to us, what we use it for, which companies help us process it and how to ask us to delete it.'
    },
    intro: {
      es: 'Qué datos tuyos recibimos, para qué los usamos y cómo pedirnos que los corrijamos o borremos.',
      en: 'What data of yours we receive, what we use it for and how to ask us to correct or delete it.'
    },
    secciones: [
      { id: 'que-guardamos', titulo: { es: 'Qué datos recibimos', en: 'What data we receive' }, texto: [
        { es: 'Al navegar por el sitio no te pedimos datos, no usamos cookies publicitarias y no medimos tu visita. Solo recibimos lo que tú nos mandas:', en: 'When you browse the site we do not ask for data, we do not use advertising cookies and we do not measure your visit. We only receive what you send us:' },
        { lista: [
          { es: 'Si presionas «Enviar solicitud»: tu nombre, tu correo, tu número de WhatsApp, lo que nos cuentas, el presupuesto si lo indicas, la cotización que armaste, el idioma y la página desde donde escribes.', en: 'If you press «Send request»: your name, your email, your WhatsApp number, what you tell us, your budget if you give one, the quote you built, the language and the page you write from.' },
          { es: 'Un código creado a partir de tu dirección IP. No permite saber quién eres y sirve para frenar envíos masivos. No guardamos la dirección misma.', en: 'A code created from your IP address. It does not tell us who you are and is used to stop mass submissions. We do not store the address itself.' },
          { es: 'Si pagas con Webpay: el monto, la fecha, el tipo de pago, las cuotas, el código de autorización y los últimos 4 dígitos de tu tarjeta. El número completo lo escribes en el sitio de Transbank y no llega a nosotros.', en: 'If you pay with Webpay: the amount, the date, the payment type, the instalments, the authorization code and the last 4 digits of your card. You enter the full number on Transbank\'s site and it does not reach us.' },
          { es: 'Si nos escribes por WhatsApp o correo: tu número o dirección y lo que nos escribas.', en: 'If you write to us on WhatsApp or by email: your number or address and whatever you write.' }
        ] },
        { es: 'Tu cotización se abre con un enlace que solo te enviamos a ti. Quien lo tenga puede ver el detalle y el estado del pago, pero no tu nombre ni tus datos de contacto.', en: 'Your quote opens with a link we send only to you. Anyone who has it can see the details and the payment status, but not your name or contact details.' }
      ] },
      { id: 'para-que', titulo: { es: 'Para qué los usamos', en: 'What we use it for' }, texto: [
        { lista: [
          { es: 'Responderte, preparar tu cotización y enviarte la confirmación de que recibimos tu solicitud. Lo hacemos porque nos lo pides y aceptas al marcar la casilla del formulario.', en: 'To reply to you, prepare your quote and send you confirmation that we received your request. We do this because you ask us to and agree by ticking the box on the form.' },
          { es: 'Registrar tu pago y enviarte el comprobante.', en: 'To record your payment and send you the receipt.' },
          { es: 'Hacer el trabajo, si nos contratas, y cumplir las obligaciones que nos pone la ley.', en: 'To do the work, if you hire us, and meet our legal obligations.' },
          { es: 'Proteger el formulario de abusos.', en: 'To protect the form from abuse.' }
        ] },
        { es: 'No vendemos tus datos, no los usamos para publicidad y no tomamos decisiones automáticas con ellos.', en: 'We do not sell your data, use it for advertising or make automated decisions with it.' }
      ] },
      { id: 'quien', titulo: { es: 'Quién nos ayuda a procesarlos', en: 'Who helps us process it' }, texto: [
        { es: 'Para funcionar usamos servicios de estas empresas. Pueden guardar los datos fuera de Chile, principalmente en Estados Unidos.', en: 'To operate, we use services from these companies. They may store the data outside Chile, mainly in the United States.' },
        { lista: [
          { es: 'Supabase: guarda las solicitudes, las cotizaciones y el registro de los pagos.', en: 'Supabase: stores the requests, the quotes and the payment records.' },
          { es: 'Transbank (Webpay): procesa los pagos con tarjeta en su propio sitio.', en: 'Transbank (Webpay): processes card payments on its own site.' },
          { es: 'Google (Gmail): envía y recibe nuestros correos.', en: 'Google (Gmail): sends and receives our emails.' },
          { es: 'Cloudflare: reenvía los correos que escribes a contacto@impulsestudio.cl.', en: 'Cloudflare: forwards the emails you send to contacto@impulsestudio.cl.' },
          { es: 'GitHub: aloja este sitio y registra las direcciones IP de las visitas por seguridad.', en: 'GitHub: hosts this site and logs visitors\' IP addresses for security.' },
          { es: 'WhatsApp (Meta): solo si eliges escribirnos por ahí.', en: 'WhatsApp (Meta): only if you choose to write to us there.' }
        ] },
        { es: 'Las páginas de clientes que puedes abrir desde nuestro sitio, como Solucar Más, son sitios aparte. Solo se cargan cuando las abres y cada una tiene sus propias reglas.', en: 'The client websites you can open from our site, such as Solucar Más, are separate sites. They only load when you open them and each has its own rules.' }
      ] },
      { id: 'cuanto', titulo: { es: 'Cuánto tiempo los guardamos', en: 'How long we keep it' }, texto: [
        { es: 'Mientras los necesitemos para responderte y hacer seguimiento a tu solicitud, o por el tiempo que exija la ley si nos contratas. Puedes pedirnos que los borremos antes.', en: 'For as long as we need it to reply and follow up on your request, or for the time the law requires if you hire us. You can ask us to delete it earlier.' }
      ] },
      { id: 'navegador', titulo: { es: 'Qué queda en tu navegador', en: 'What stays in your browser' }, texto: [
        { es: 'Tu cotización y el mensaje que escribes se guardan solo en la pestaña abierta y se borran al cerrarla. A nosotros nos llegan solo si envías la solicitud. Y recordamos si prefieres el modo claro u oscuro y el idioma.', en: 'Your quote and the message you write are kept only in the open tab and are deleted when you close it. They only reach us if you send the request. And we remember your light or dark mode and your language.' }
      ] },
      { id: 'derechos', titulo: { es: 'Tus derechos', en: 'Your rights' }, texto: [
        { es: 'Puedes pedirnos, gratis y en cualquier momento:', en: 'You can ask us, free of charge and at any time, to:' },
        { lista: [
          { es: 'saber qué datos tuyos tenemos y recibir una copia;', en: 'tell you what data of yours we have and give you a copy;' },
          { es: 'corregirlos si están mal;', en: 'correct it if it is wrong;' },
          { es: 'borrarlos;', en: 'delete it;' },
          { es: 'dejar de usarlos o bloquearlos por un tiempo.', en: 'stop using it or block it for a time.' }
        ] },
        { es: 'Escríbenos a contacto@impulsestudio.cl desde el mismo correo con el que nos contactaste. También puedes retirar tu autorización por esa vía.', en: 'Write to contacto@impulsestudio.cl from the same email address you used to contact us. You can also withdraw your consent this way.' },
        { es: 'Tratamos tus datos según la Ley 19.628 sobre protección de la vida privada y las normas que la modifiquen, incluida la Ley 21.719 cuando entre en vigencia.', en: 'We handle your data under Chilean Law 19.628 on the protection of private life and the rules that amend it, including Law 21.719 once it comes into force.' }
      ] },
      { id: 'cambios', titulo: { es: 'Cambios a esta política', en: 'Changes to this policy' }, texto: [
        { es: 'Si cambiamos algo importante, actualizamos esta página y la fecha que aparece arriba.', en: 'If we change something important, we update this page and the date shown at the top.' }
      ] }
    ]
  }
};
