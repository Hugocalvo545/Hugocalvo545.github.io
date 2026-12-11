# Política de privacidad: lo que falta antes de publicarla

Notas para Hugo sobre `privacidad.html` y `docs/politica-privacidad.md` (11 de diciembre de 2026). Este fichero no se publica: la web no lo enlaza.

Fuentes: `docs/hitos/H31.md`, `H33.md`, `H34.md`, `H18-privacidad.md`, `docs/SPEC.md`, `docs/SETUP.md`, `src/domain/retention.ts`, `src/agents/route-reviews.ts` y las migraciones 0091, 0093 y 0125 de marketing-ops (rama `centro/h34-encargos-de-los-clientes-de-la-ruta-mxit5wpa`), y `servidor/README.md`, `docs/servicios-configuracion.md` y la versión anterior de la política en este repo.

## 1. TODO(hugo) del texto

Cada uno está en el texto, en su sitio, con la marca TODO(hugo), igual en `privacidad.html` y en `docs/politica-privacidad.md`. La prueba `servidor/test/privacidad.test.js` comprueba que los dos dicen lo mismo, que tienen todas las anclas y que no llevan rayas (`npm test` desde `servidor/`). Antes de publicar, busca «TODO(hugo)» en `privacidad.html`: no debe quedar ninguno.

| # | Dónde | Qué falta | Por qué no sale de los repos |
|---|---|---|---|
| 1 | Cabecera | Fecha de publicación | Se pone al publicar |
| 2 | #responsable | NIF | Lo pediste como TODO(hugo). La versión anterior tenía uno: confírmalo |
| 3 | #responsable | Dirección fiscal | Lo pediste como TODO(hugo). La versión anterior tenía un domicilio: confirma si es el fiscal |
| 4 | #auditoria y #ia | Qué asistentes de IA usa la auditoría y si reciben algún dato del cliente | No pude leer el código de la auditoría (`src/domain/ai-audit-measure.ts` y los agentes de H29): el permiso se quedó sin decidir y lo retiré |
| 5 | #clientes | Plazo del resto de los datos del encargo (`mkt.client_orders.data`: negocio, servicios, horario, dominio, datos legales, WhatsApp) | La 0125 y H34 solo borran las fotos y el logo a los 30 días de entregar o cancelar. Los datos del encargo no tienen limpieza |
| 6 | #clientes | Dónde se guarda el código de las webs de clientes (repo `webs-clientes`) | H34 nombra el repo pero no el proveedor (¿GitHub?) ni si es privado |
| 7 | #prospeccion | Plazo cuando el negocio contesta y hay conversación | `retention.ts`: «se queda sin plazo automático hasta que lo revise el abogado» |
| 8 | #visitas | Plazo de tus notas de visita (`route_stops`: resultado, nota y nombre) | H33 no les pone limpieza: solo a la copia del día, las coordenadas y los descartados |
| 9 | #encargados y #transferencias | Región de la base de datos Supabase de marketing-ops | `docs/SETUP.md` dice «Europa (Frankfurt o Irlanda)» sin decir cuál; H18 habla de Londres para GEOPilot |
| 10 | #encargados y #transferencias | Región de Upstash | Ya estaba pendiente en el borrador anterior |
| 11 | #encargados | Entidad de Google que presta Places API y PageSpeed, y su garantía | No sale de los repos (Google LLC o Google Ireland) |
| 12 | #encargados y #transferencias | Proveedor del buzón hugo@hugocalvo.dev y su ubicación | La ficha dice que se creó el 5 de noviembre, pero ningún repo dice dónde (H31 lo deja como decisión tuya) |

## 2. Lo que conviene que mire un profesional

1. **La base legal del correo de permiso (#prospeccion).** Lo he puesto como interés legítimo (art. 6.1.f RGPD), siguiendo la consulta telefónica a la AEPD del 6 de octubre de 2026 (ADR-0034): el correo de permiso no es comercial y el comercial solo sale con un «sí». Hace falta el análisis de ponderación por escrito y confirmar que encaja con el art. 21 de la LSSI.
2. **Conversaciones sin plazo (#prospeccion).** Hoy, quien contesta se queda sin plazo de borrado. Una política no puede decir «sin plazo» para eso: hay que fijarlo (TODO 7).
3. **La lista de exclusión común con GEOPilot.** Una baja vale para las dos marcas y la prospección mira los hilos de GEOPilot antes de escribir. Si GEOPilot no tiene el mismo responsable (Hugo Calvo García como persona física), esto es una comunicación de datos entre responsables y hay que explicarlo de otra forma.
4. **La búsqueda de publicaciones (#busquedas).** Interés legítimo sobre publicaciones públicas, sin avisar a la persona hasta que le contesto. Revisar el deber de informar del art. 14 RGPD (y si vale la excepción del 14.5.b) y las condiciones de Brave sobre guardar resultados, que H33 no pudo leer.
5. **Las visitas y las reseñas (#visitas).** El texto de las reseñas de Google pasa por Anthropic para el veredicto. Revisar si las condiciones de Places permiten mandarlo a un tercero y si hace falta algo más que el interés legítimo.
6. **La casilla de los formularios.** `js/servicios.js` dice «acepto el uso de mis datos», que suena a consentimiento, mientras la política dice medidas precontractuales (6.1.b). Conviene que la casilla diga «He leído la política de privacidad» y nada más, o que el profesional decida cuál vale.
7. **Las garantías de Estados Unidos.** He mantenido «adherido al Marco de Privacidad de Datos» para Vercel, Resend, Cloudflare, Google y GitHub, como estaba en el borrador, y cláusulas contractuales tipo para Anthropic, como en H18. Hay que comprobarlo en https://www.dataprivacyframework.gov/list el día de publicar.
8. **Las fotos de los clientes (#clientes).** Pueden salir personas (empleados, clientes del negocio). Quizá haga falta una línea en el formulario de alta o en las condiciones: el cliente garantiza que tiene permiso para publicarlas. No la he puesto porque no sale de los repos.
9. **El papel de Hugo con las webs de clientes.** Con los datos de los visitantes de esas webs, Hugo es encargado del tratamiento del cliente (alojamiento y mantenimiento). Eso va en un contrato de encargado con cada cliente, no en esta política.

## 3. Lo que el texto describe y aún no está en marcha

- **La prospección de hugocalvo.dev (H31) es solo un plan.** La marca `hugocalvo` no tiene `prospecting`, `origin_notice` ni firma (0118). El apartado #prospeccion describe el plan de H31: si al construirlo cambia algo (proveedor del buzón, qué se guarda, la baja), hay que cambiar el texto antes de enviar el primer correo.
- **Los formularios de la web siguen apagados** (`formularios.activos: false`). El apartado #contacto ya los cubre.
- **H33 y H34 no están fusionados** en marketing-ops. Los plazos y los datos salen de sus ramas.

## 4. URLs de las anclas para marketing-ops

| Ancla | URL | Dónde va |
|---|---|---|
| #prospeccion | https://hugocalvo.dev/privacidad.html#prospeccion | `origin_notice` de la marca `hugocalvo` (H31, como la 0091 de GEOPilot) |
| #clientes | https://hugocalvo.dev/privacidad.html#clientes | `route.orders.privacy_url` (H34, 0125) |
| #visitas | https://hugocalvo.dev/privacidad.html#visitas | La hoja de la visita o la demo, si se enlaza |
| #busquedas | https://hugocalvo.dev/privacidad.html#busquedas | La respuesta preparada de «Gente que pide ayuda», si se enlaza |
| #contacto | https://hugocalvo.dev/privacidad.html#contacto | `formularios.privacidad_url` de `assets/data/servicios.json` |
| #auditoria | https://hugocalvo.dev/privacidad.html#auditoria | La página de pago o los datos públicos de Stripe |
| #derechos | https://hugocalvo.dev/privacidad.html#derechos | Respuestas a quien pregunta por sus datos |

Todas funcionan solo cuando `privacidad.html` esté publicada en hugocalvo.dev.

## 5. Otras cosas que he visto

- **El correo de contacto de la web:** `index.html` y `servidor/README.md` (`MAIL_TO`) siguen con la dirección de Gmail. La política da hugo@hugocalvo.dev para los derechos. No lo he cambiado: no es parte del encargo.
- **El aviso legal** (`aviso-legal.html`) probablemente tiene el NIF y el domicilio de antes. Si cambian, hay que cambiarlos también allí.
- **Las demos y el formulario de alta** se ven en demos-hugocalvo.vercel.app. Si guardan algo en el navegador (`localStorage`), su propia página debería decirlo: esta política solo habla de las cookies de hugocalvo.dev.
