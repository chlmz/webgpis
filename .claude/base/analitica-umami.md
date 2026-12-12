# Analítica del sitio (Umami Cloud, sin cookies)

Medición agregada de visitas. Sin cookies, sin banner, sin publicidad y sin seguimiento individual (LGPD). El sitio solo envía páginas vistas, origen y los clics listados abajo.

## Cómo está instalado

- **Un solo script por página:** `assets/js/analytics.js`, insertado por `head_block()` en `tools/i18n/build.py` en todas las páginas PT, en `/en/` y en `404.html`. La página del juego (`vila-estrelada/`) está fuera de la generación y lleva la etiqueta a mano.
- **El Website ID vive solo en `analytics.js`** (línea `WEBSITE_ID`). Vacío = no carga nada. No es un secreto: aparece en el HTML publicado.
- Solo cuenta en `gpisresearch.org` (`data-domains`): localhost y previsualizaciones no se registran.
- Respeta la señal «Não rastrear» del navegador (`data-do-not-track`).
- **Google Analytics:** retirado. `assets/js/ga4.js` se eliminó y `build.py` borra cualquier bloque `gtag` que encuentre. Para reactivarlo habría que revisar antes el consentimiento (LGPD).

## Eventos (agregados)

| Evento | Cuándo |
|---|---|
| `clique-whatsapp` | clic en un enlace a `wa.me` o `api.whatsapp.com` |
| `clique-instagram` | clic en un enlace a instagram.com |
| `clique-facebook` | clic en un enlace a facebook.com |
| `link-externo` | clic en cualquier otro enlace a otro dominio (propiedad `dominio`) |
| `download` | clic en un archivo (pdf, doc/docx, xls/xlsx, ppt/pptx, csv, zip, mp4…) del propio sitio (propiedad `arquivo`) |
| `envio-formulario` | envío de un formulario (hoy el sitio no tiene ninguno) |

Cada evento lleva solo la página donde ocurrió. Nunca se envía el texto del mensaje de WhatsApp ni parámetros de la URL.

Cada evento cuenta para el tope mensual del plan gratuito (a confirmar en el panel; las fuentes consultadas indican 100 mil eventos al mes).

## Etiquetas UTM para las redes

Se añaden al final del enlace que se publica. Siempre en minúsculas, sin tildes ni espacios (usar `_`).

| Parámetro | Valores |
|---|---|
| `utm_source` | `instagram` · `facebook` · `x` · `whatsapp` |
| `utm_medium` | `bio` · `story` · `post` · `grupo_familias` |
| `utm_campaign` | nombre corto del post o la serie, por ejemplo `coorte_2026` |

Ejemplos:

```text
https://gpisresearch.org/familias/?utm_source=instagram&utm_medium=bio&utm_campaign=coorte
https://gpisresearch.org/novidades/?utm_source=facebook&utm_medium=post&utm_campaign=premio_pepe_mujica
https://gpisresearch.org/familias/?utm_source=whatsapp&utm_medium=grupo_familias&utm_campaign=atualizar_cadastro
```

En el panel de Umami aparecen en la sección **UTM** de cada sitio. Si un enlace no lleva etiquetas, la visita se ve como «directo» o por su referrer.

## Acceso de solo lectura para el analista

Umami Cloud: **Websites → (sitio) → Edit → Share URL**, activar el interruptor y copiar el enlace. Es público (quien lo tenga puede verlo) y de solo lectura. Si hay que cortar el acceso, regenerar el enlace desde el mismo lugar. No verificado: si el plan gratuito incluye esta opción; comprobarlo en el panel.

## Pendientes de verificar en el panel

- Región donde Umami guarda los datos (las fuentes consultadas no la indican).
- Tope mensual de eventos y retención de datos del plan gratuito (las fuentes indican 6 meses).
- Que aparezca el Share URL.
