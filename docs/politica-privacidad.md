# Política de privacidad

Última actualización: TODO(hugo): fecha de publicación.

Aquí explico qué datos personales trato, para qué, con qué base legal, cuánto tiempo los guardo, con quién los comparto y cómo puedes ejercer tus derechos. Cada actividad tiene su apartado:

- [Contacto y formularios de la web](#contacto)
- [Pago de la auditoría de visibilidad en IA](#auditoria)
- [Formulario de alta de clientes](#clientes)
- [Correo de permiso a negocios](#prospeccion)
- [Visitas en persona y demos](#visitas)
- [Búsqueda de publicaciones públicas](#busquedas)
- [Navegación por la web y cookies](#cookies)

Y lo que vale para todas: [responsable](#responsable), [proveedores](#encargados), [transferencias fuera de la UE](#transferencias), [uso de la inteligencia artificial](#ia), [plazos](#conservacion), [tus derechos](#derechos) y [seguridad](#seguridad).

<a id="responsable"></a>
## 1. Responsable

- **Responsable:** Hugo Calvo García.
- **NIF:** TODO(hugo).
- **Dirección fiscal:** TODO(hugo).
- **Correo para todo lo relacionado con tus datos:** hugo@hugocalvo.dev.
- **Teléfono:** +34 638 091 795.

Trato tus datos yo mismo: nadie más tiene acceso a ellos, salvo los proveedores que uso para que todo funcione, que están en el apartado de [proveedores](#encargados).

<a id="contacto"></a>
## 2. Contacto y formularios de la web

**Cuándo:** me escribes por correo o por WhatsApp, o rellenas los formularios «Solicitar alta» o «Briefing» de la zona de servicios.

**Qué datos:**

- **Correo o WhatsApp:** los que me envíes, normalmente nombre, correo o teléfono y tu mensaje.
- **«Solicitar alta»:** servicio y plan, tu web, qué necesitas, nombre, empresa (opcional), correo y teléfono (opcional).
- **«Briefing»:** tipo de proyecto, objetivo, funcionalidades, plazo, presupuesto orientativo, web (opcional) y tus datos de contacto.
- **Protección contra el spam:** la dirección IP desde la que envías el formulario y la señal de verificación de Cloudflare Turnstile.

**Para qué:** responderte, revisar si tu caso encaja y, si lo pides, enviarte un presupuesto o el enlace de pago. Cuando envías un formulario te llega un correo automático con el resumen de lo que has mandado, y a mí un aviso.

**Base legal:**

- Responder y preparar el presupuesto: medidas precontractuales que me pides tú (art. 6.1.b RGPD).
- Protección contra el spam: mi interés legítimo en proteger la web y el servicio de envíos automáticos (art. 6.1.f RGPD).

**Cuánto tiempo:**

- Si no llegamos a trabajar juntos: 12 meses desde el último contacto, por si retomamos la conversación. Después los borro.
- Si contratas: los plazos de clientes del apartado de [plazos](#conservacion).
- La IP del límite de envíos: 1 hora.
- El aviso a mi móvil: hasta 12 horas en el servidor de avisos. Solo lleva el tipo de aviso y el servicio (por ejemplo, «Nueva solicitud: Webs y landings»), ningún dato personal.

**Datos obligatorios:** los campos marcados como obligatorios hacen falta para atender tu solicitud. Si no los rellenas, no puedo responderte por esa vía, pero siempre puedes escribirme por correo o por WhatsApp.

**Quién interviene:** Vercel (el servidor de api.hugocalvo.dev que recibe los formularios), Cloudflare (Turnstile), Upstash (límite de envíos y control de avisos duplicados), Resend (envío de los correos automáticos), Google (Gmail, el buzón donde recibo los avisos), ntfy.sh (aviso a mi móvil, sin datos personales), el proveedor de mi buzón hugo@hugocalvo.dev y WhatsApp, si me escribes por ahí. Detalle en [proveedores](#encargados).

<a id="auditoria"></a>
## 3. Pago de la auditoría de visibilidad en IA

**Cuándo:** pagas la auditoría de visibilidad en IA desde su enlace de pago de Stripe.

**Qué datos:** nombre, correo, empresa (opcional), dirección de facturación, NIF (opcional), web a auditar e importe. **No recibo los datos de tu tarjeta:** los trata Stripe.

**Para qué:**

- Prestar la auditoría que has contratado. Para hacerla analizo las páginas públicas de la web a auditar y pregunto a varios asistentes de IA por tu sector y tu zona. TODO(hugo): qué asistentes de IA son y confirmar que no reciben tu nombre, tu correo ni tus datos de facturación.
- Calcular los impuestos, que hace Stripe Tax.
- Emitir la factura, que hago yo con Gestolio, mi programa de facturación.

**Base legal:** ejecución del contrato (art. 6.1.b RGPD) y cumplimiento de las obligaciones fiscales y contables (art. 6.1.c RGPD).

**Cuánto tiempo:** los plazos de clientes del apartado de [plazos](#conservacion).

**Quién interviene:** Stripe (el pago y los impuestos; para el pago y la prevención del fraude actúa como responsable independiente), Vercel (el servidor que recibe el aviso de pago y mi herramienta de gestión, donde preparo la auditoría), Supabase (la base de datos de Gestolio y la de mi herramienta), Resend (el correo de confirmación), Google (Gmail) y ntfy.sh (aviso sin datos personales). Detalle en [proveedores](#encargados).

<a id="clientes"></a>
## 4. Formulario de alta de clientes

**Cuándo:** has contratado una web o un asistente y te mando por WhatsApp un enlace privado para que me pases los datos que necesito para prepararlo.

**El enlace:** es solo para ti, sin cuenta ni contraseña. Vale 30 días; si caduca y te lo vuelvo a enviar, vale 30 días más. Se abre en demos-hugocalvo.vercel.app y los buscadores no lo indexan.

**Qué datos:**

- **Tu negocio:** nombre, dirección y teléfono. Al abrir el formulario los leo de tu ficha pública de Google en ese momento para que los confirmes o los corrijas. Lo que guardo es lo que confirmas tú, no la copia de Google.
- **Servicios y precios, y horario.**
- **Fotos y logo:** hasta 8 fotos y un logo, de 3 MB como mucho cada uno (JPEG, PNG o WebP).
- **Dominio:** el que ya tienes o el que quieres.
- **Datos legales** para el aviso legal y la privacidad de tu web: titular, NIF o CIF, dirección fiscal y correo de contacto.
- **Número de WhatsApp** para el botón de tu web.

**Las fotos y su ubicación:** una foto puede llevar dentro el lugar donde se hizo. Si tu navegador tiene JavaScript activado, la foto se reduce antes de subirla y esa información se pierde; si no, se guarda tal cual. Si no quieres compartirla, quítala antes de subir la foto.

**Para qué:** montar tu web (o preparar tu asistente) con tus datos y redactar su aviso legal y su privacidad. Los datos del negocio, los servicios, el horario, las fotos, el logo, el WhatsApp y los datos legales se publican en tu web cuando la entrego, porque es para lo que me los das. Reviso tu web antes de publicarla.

**Base legal:** ejecución del contrato (art. 6.1.b RGPD).

**Cuánto tiempo:**

- Fotos y logo en mi herramienta: se borran 30 días después de entregar la web o de cancelar el encargo.
- El resto de los datos del encargo: TODO(hugo).
- Lo publicado en tu web sigue en ella mientras esté publicada.
- Los datos de facturación del contrato: los plazos de clientes del apartado de [plazos](#conservacion).

**Quién interviene:** Vercel (el formulario, mi herramienta y tu web), Supabase (la base de datos donde se guardan el encargo, las fotos y el logo), Google (solo para leer tu ficha pública al abrir el formulario), WhatsApp (el envío del enlace) y TODO(hugo): dónde se guarda el código de las webs de clientes. Detalle en [proveedores](#encargados).

<a id="prospeccion"></a>
## 5. Correo de permiso a negocios

**Qué hago:** busco negocios con una web que puedo ayudar a mejorar. Antes de enviarte nada comercial, te escribo un único correo para preguntarte si quieres que te envíe lo que he visto. Ese correo no lleva oferta, precio ni enlaces a mis servicios. Si no contestas o me dices que no, no vuelvo a escribirte.

**De dónde sale tu dirección:** de la web pública de tu negocio. Encuentro los negocios en Google Maps y leo la dirección de correo que publican en su web; guardo la dirección exacta de la página en la que aparece. Cada correo dice de dónde salió la dirección y enlaza a este apartado.

**Qué guardo:**

- **Del negocio:** nombre, web, dominio, ciudad y la valoración de su ficha de Google.
- **Lo que vería cualquier visitante en tu portada:** si usa HTTPS y cuánto le queda al certificado, sus cabeceras de seguridad, la versión del gestor de contenidos si se ve en la portada, los registros SPF y DMARC del dominio, la velocidad (con PageSpeed Insights), si se adapta al móvil, sus datos estructurados y si deja entrar a los bots de IA en su robots.txt. Nunca pruebo formularios ni accesos, ni pido páginas que la portada no enlaza.
- **El contacto:** la dirección de correo, la página donde la encontré y, si aparece, el nombre de la persona de contacto.
- **La comprobación de la dirección:** el resultado de verificar que la dirección existe antes de escribirte.
- **Los correos** que nos crucemos.
- **Si dices que sí:** tu respuesta tal cual y su fecha, como prueba de tu permiso.

**Para qué:** preguntarte si quieres el análisis de tu web y, solo si dices que sí, enviártelo con el enlace a los servicios que encajan. Cada correo lo reviso y lo apruebo yo antes de que salga.

**Base legal:**

- El correo de permiso: mi interés legítimo en ofrecer mis servicios a negocios que publican su correo de contacto (art. 6.1.f RGPD).
- El análisis y lo que venga después: tu consentimiento, que me das al contestar que sí (art. 6.1.a RGPD) y que puedes retirar cuando quieras.

**La baja:** responde «baja» a cualquiera de mis correos o escríbeme a hugo@hugocalvo.dev. También firmo GEOPilot, otro proyecto mío: una baja en uno vale para los dos, y nunca escribo desde aquí a un negocio que ya tiene una conversación con GEOPilot. Tu dirección queda en una lista de exclusión, sin plazo, solo para no volver a escribirte.

**Cuánto tiempo:**

- Si no contestas: 12 meses desde la última actividad. Después anonimizo tu nombre, tu correo, tu web y los correos (el nombre del negocio se queda para no volver a escribirle).
- La comprobación de la dirección: 12 meses. El proveedor que la hace borra lo suyo a los 60 días.
- Si contestas y hablamos: TODO(hugo).
- La lista de exclusión: sin plazo, solo con la dirección y solo para respetar tu baja.

**Quién interviene:** Google (Places API, para encontrar negocios, y PageSpeed Insights, que solo recibe la dirección de tu web), Bouncer (comprobación de la dirección), el proveedor de mi buzón hugo@hugocalvo.dev, Supabase (base de datos), Vercel (mi herramienta) y Anthropic (clasifica tus respuestas y me prepara un borrador, que reviso yo). Detalle en [proveedores](#encargados) y en [uso de la inteligencia artificial](#ia).

<a id="visitas"></a>
## 6. Visitas en persona y demos

**Qué hago:** visito negocios de mi zona (Vicálvaro, Madrid, y alrededores) para enseñarles una demo de lo que puedo hacer por ellos. Los encuentro en Google Maps y miro su web como lo haría cualquier visitante.

**Qué leo de Google y no guardo:** nombre, dirección, horario, teléfono, web, valoración y reseñas. Los leo al usarlos. La única copia es la de las paradas del día, para ver la ruta en el móvil, y se borra al día siguiente.

**Qué guardo:**

- El identificador de Google del negocio, su sector y lo que calculo yo: lo que se ve en su web, la oferta que encaja y una puntuación.
- Mis visitas: el resultado, mis notas y el nombre con el que apunté el negocio.
- La ubicación del negocio (latitud y longitud): 30 días.

**Las reseñas:** si alguna reseña habla de llamadas o de mensajes, su texto (hasta 600 caracteres por reseña, sin el nombre de quien la escribió) pasa por un modelo de IA de Anthropic para saber si se quejan de que no cogen el teléfono. No guardo las reseñas: solo la respuesta y una huella cifrada del texto (SHA-256), para no volver a preguntar si no han cambiado.

**La demo:** después de la visita te puedo dejar el enlace a una demo con tu negocio (también como código QR en una hoja impresa).

- El enlace lleva un código aleatorio de 16 bytes, no pide cuenta y los buscadores no lo indexan.
- Caduca a los 60 días. Si vuelvo a visitarte, se alarga con el mismo enlace. Caducado, ya no enseña nada de tu negocio y lo borro en la limpieza siguiente.
- Al abrirla, la demo vuelve a leer tu ficha pública de Google y la tiene 15 minutos en memoria, sin guardarla.
- La demo que te dejo no usa IA: su chat contesta con respuestas programadas.
- Se ve en demos-hugocalvo.vercel.app.

**Para qué:** decidir qué negocios visitar, preparar cada visita, enseñarte la demo y recordar qué hablamos.

**Base legal:** mi interés legítimo en ofrecer mis servicios a negocios de mi zona (art. 6.1.f RGPD). Casi todo son datos de negocios, pero si tu negocio lleva tu nombre o eres autónomo, algunos pueden ser datos personales.

**Cuánto tiempo:**

- La copia del día: hasta el día siguiente.
- La ubicación: 30 días.
- Los negocios descartados (sin nada que ofrecerles, cerrados o fuera de la zona): 90 días.
- Si me dices que no te interesa: guardo solo el identificador de Google y ese estado, sin plazo, para no volver a proponerme la visita.
- Mis notas de cada visita: TODO(hugo).
- El enlace de la demo: hasta que caduca.

**Quién interviene:** Google (Places API), Vercel (mi herramienta y las demos), Supabase (base de datos) y Anthropic (la revisión de las reseñas). Detalle en [proveedores](#encargados).

<a id="busquedas"></a>
## 7. Búsqueda de publicaciones públicas

**Qué hago:** de lunes a viernes busco en internet publicaciones públicas de los últimos 7 días en las que alguien de Madrid y alrededores pide un programador, un informático o una web, para ofrecerle mi ayuda.

**Cómo:** con el buscador Brave Search. Solo me quedo con los resultados que nombran una zona (Madrid, Vicálvaro, Coslada, San Blas, Moratalaz o Rivas) y una frase de alguien que pide ayuda, como «busco programador» o «necesito una web».

**Qué guardo:** el enlace de la publicación (sin parámetros de seguimiento), su título, un extracto de 240 caracteres como mucho tal como lo da el buscador, su fecha y la respuesta que te preparo. **Nunca abro la página:** no leo el resto de la publicación, ni tu perfil, ni tus contactos.

**Para qué:** contestarte yo, a mano y desde mi cuenta, si creo que puedo ayudarte. Nada se publica ni se envía solo.

**Base legal:** mi interés legítimo en responder a quien pide en público un servicio como el mío (art. 6.1.f RGPD).

**Cuánto tiempo:** 30 días, te conteste o no.

**Quién interviene:** Brave Search (el buscador, que no recibe datos tuyos de mi parte: solo las frases que busco), Supabase (base de datos) y Vercel (mi herramienta). Si no quieres que use tu publicación, escríbeme a hugo@hugocalvo.dev con el enlace y la borro.

<a id="cookies"></a>
## 8. Navegación por la web y cookies

- **Visitas a hugocalvo.dev:** el servidor de alojamiento registra datos técnicos de la conexión, como la dirección IP, para servir la web y protegerla frente a abusos. Base legal: mi interés legítimo en mantener la web disponible y segura (art. 6.1.f RGPD).
- **Cookies:** la web no usa cookies ni herramientas de publicidad o de analítica.
- **Formularios:** Cloudflare Turnstile puede usar datos técnicos de tu navegador solo para comprobar que no eres un robot.
- **Tema claro u oscuro:** en el currículum y en el portfolio, si eliges el tema, tu navegador guarda esa preferencia para la próxima visita. Ese dato no sale de tu navegador y puedes borrarlo cuando quieras.

<a id="encargados"></a>
## 9. Proveedores

No vendo tus datos ni los cedo a nadie para publicidad. Para que todo funcione uso estos proveedores, que tratan los datos solo para darme su servicio:

| Proveedor | Para qué | Ubicación y garantías |
|---|---|---|
| Vercel Inc. | El servidor de api.hugocalvo.dev (formularios y avisos de pago), mi herramienta de gestión, el formulario de alta, las demos y las webs de clientes | EE. UU. Adherido al Marco de Privacidad de Datos UE-EE. UU. |
| Supabase Inc. | La base de datos de mi herramienta (prospección, visitas, búsquedas, encargos, fotos y logos) | TODO(hugo): región de la base de datos de mi herramienta |
| Gestolio (mi programa de facturación), alojado en Supabase | Emitir y guardar las facturas | Reino Unido (Londres). Decisión de adecuación de la Comisión Europea (art. 45 RGPD) |
| Stripe Payments Europe, Ltd. | El pago de la auditoría y el cálculo de impuestos (Stripe Tax) | Irlanda (UE). Para el pago y la prevención del fraude actúa como responsable independiente, según su propia [política de privacidad](https://stripe.com/es/privacy) |
| Resend | El envío de los correos automáticos de los formularios y del pago | EE. UU. Adherido al Marco de Privacidad de Datos UE-EE. UU. |
| Cloudflare, Inc. (Turnstile) | La verificación contra robots en los formularios | EE. UU. Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo |
| Upstash, Inc. | El límite de envíos por hora (guarda la IP 1 hora) y el control de avisos duplicados | TODO(hugo): región elegida. Cláusulas contractuales tipo de su contrato de encargado |
| ntfy.sh | El aviso a mi móvil de que ha llegado una solicitud o un pago | No recibe datos personales: solo el tipo de aviso y el servicio |
| Bouncer | Comprobar que una dirección de correo existe antes de escribir | UE (Polonia). Contrato de encargado del tratamiento |
| Anthropic PBC | Los modelos de IA del apartado de [uso de la inteligencia artificial](#ia) | EE. UU. Cláusulas contractuales tipo (art. 46 RGPD) |
| Google LLC (Gmail) | El buzón donde recibo los avisos y desde el que respondo | EE. UU. Adherido al Marco de Privacidad de Datos UE-EE. UU. |
| Google (Places API y PageSpeed Insights) | Leer las fichas públicas de los negocios y medir la velocidad de su web | TODO(hugo): entidad de Google que presta el servicio y su garantía |
| Brave Software (Brave Search) | El buscador de la [búsqueda de publicaciones](#busquedas) | No le envío datos personales: solo las frases que busco |
| TODO(hugo): proveedor del buzón | Mi buzón hugo@hugocalvo.dev | TODO(hugo) |
| WhatsApp Ireland Limited | Los mensajes si me escribes por WhatsApp, y el envío del enlace del formulario de alta | Irlanda (UE). Trata los mensajes según su propia política de privacidad |
| GitHub, Inc. (GitHub Pages) | El alojamiento de hugocalvo.dev | EE. UU. Adherido al Marco de Privacidad de Datos UE-EE. UU. |

También comunico datos a la Agencia Tributaria y a otras administraciones cuando lo exige la ley.

<a id="transferencias"></a>
## 10. Transferencias fuera de la UE

Algunos proveedores están fuera del Espacio Económico Europeo:

- **Estados Unidos:** Vercel, Resend, Cloudflare, Google y GitHub están adheridos al Marco de Privacidad de Datos UE-EE. UU., que la Comisión Europea reconoce como adecuado (art. 45 RGPD). Con Anthropic, la transferencia se ampara en cláusulas contractuales tipo (art. 46 RGPD).
- **Reino Unido:** la base de datos de Gestolio está en Londres. El Reino Unido tiene una decisión de adecuación de la Comisión Europea (art. 45 RGPD).
- TODO(hugo): Upstash, la base de datos de mi herramienta y el buzón hugo@hugocalvo.dev, según su región.

Puedes pedirme una copia de las garantías escribiendo a hugo@hugocalvo.dev.

<a id="ia"></a>
## 11. Uso de la inteligencia artificial

Uso modelos de IA de Anthropic (Claude) para:

- **Clasificar las respuestas** a mis correos y **prepararme un borrador** de contestación. Lo leo y lo apruebo yo antes de que salga.
- **Revisar reseñas** de negocios, como explico en [visitas en persona y demos](#visitas).
- TODO(hugo): la auditoría de visibilidad en IA (qué asistentes de IA se usan y qué datos reciben).

**Sin decisiones automatizadas:** ninguna decisión que te afecte se toma sola. Reviso yo cada correo, cada visita y cada respuesta.

<a id="conservacion"></a>
## 12. Cuánto tiempo guardo los datos

Cada apartado dice sus plazos. Además:

- **Clientes:** mientras dure la relación y, después, durante los plazos legales: 6 años para la documentación contable y las facturas (art. 30 del Código de Comercio), 4 años a efectos fiscales y hasta 5 años para posibles responsabilidades.
- Pasados los plazos, los datos se bloquean y se suprimen según el art. 32 de la LOPDGDD.

<a id="derechos"></a>
## 13. Tus derechos

Puedes ejercer en cualquier momento estos derechos escribiendo a hugo@hugocalvo.dev:

- **Acceso:** saber qué datos tuyos trato.
- **Rectificación:** corregirlos.
- **Supresión:** pedir que los borre.
- **Oposición:** oponerte al tratamiento. En la prospección, las visitas y la búsqueda de publicaciones, que se basan en mi interés legítimo, dejo de tratar tus datos en cuanto me lo pidas, salvo lo justo para no volver a contactarte.
- **Limitación:** pedir que limite su uso.
- **Portabilidad:** recibir los datos que me diste en un formato que puedas llevarte.
- **Retirar tu consentimiento** cuando el tratamiento se base en él, sin que eso afecte a lo hecho antes.

Te respondo en un mes como máximo. Si tengo dudas razonables sobre tu identidad, puedo pedirte que la acredites (art. 12.6 RGPD).

Si crees que no he tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos ([www.aepd.es](https://www.aepd.es)).

<a id="seguridad"></a>
## 14. Seguridad

- La web, los formularios y las demos se sirven cifrados (HTTPS).
- Las claves de los servicios están fuera del código, en variables de entorno del servidor.
- Los enlaces privados (formulario de alta y demos) llevan un código aleatorio, no se indexan y caducan.
- Solo yo accedo a tus datos.

## 15. Más información

Los datos del titular y las condiciones de uso de la web están en el [aviso legal](https://hugocalvo.dev/aviso-legal.html). La contratación se rige por las [condiciones de contratación](https://hugocalvo.dev/condiciones.html).
