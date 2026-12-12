/* GPIS — medición de visitas agregada, sin cookies (Umami Cloud).
 *
 * El "Website ID" del panel de Umami vive solo en la línea WEBSITE_ID de abajo
 * (no es un secreto: aparece en el HTML publicado). Si se vacía, este archivo no
 * carga nada ni envía nada.
 * El script se inserta desde tools/i18n/build.py (head_block): no editar el HTML.
 *
 * Qué se mide: páginas vistas, origen (referrer y etiquetas utm_*) y los clics
 * de abajo. No se guardan IP, cookies ni identificadores de persona.
 * Detalles y etiquetas UTM: .claude/base/analitica-umami.md
 */
(function () {
  'use strict';

  var WEBSITE_ID = '703b7ad2-559a-4d15-9c29-e67c298f1042'; // Website ID de Umami (panel de Umami)
  var SCRIPT_SRC = 'https://cloud.umami.is/script.js';
  var DOMAINS = 'gpisresearch.org,www.gpisresearch.org'; // no contar localhost ni previews

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(WEBSITE_ID)) return;

  var s = document.createElement('script');
  s.defer = true;
  s.src = SCRIPT_SRC;
  s.setAttribute('data-website-id', WEBSITE_ID);
  s.setAttribute('data-domains', DOMAINS);
  s.setAttribute('data-do-not-track', 'true'); // respeta la señal "No rastrear" del navegador
  document.head.appendChild(s);

  var DOWNLOAD = /\.(pdf|docx?|xlsx?|pptx?|csv|zip|rar|7z|mp4|mov|mp3|do|dta|rdata)$/i;

  function track(name, data) {
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(name, data);
    }
  }

  function isHost(host, domain) {
    return host === domain || host.slice(-(domain.length + 1)) === '.' + domain;
  }

  function onLink(ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    var url;
    try { url = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

    var page = location.pathname;
    var host = url.hostname.replace(/^www\./, '');
    var here = location.hostname.replace(/^www\./, '');

    // Solo se envía la página donde estaba el clic y el destino general: nunca el
    // texto de los mensajes de WhatsApp ni parámetros de la URL.
    if (isHost(host, 'wa.me') || isHost(host, 'whatsapp.com')) {
      track('clique-whatsapp', { pagina: page });
    } else if (isHost(host, 'instagram.com')) {
      track('clique-instagram', { pagina: page });
    } else if (isHost(host, 'facebook.com') || isHost(host, 'fb.com') || host === 'fb.me') {
      track('clique-facebook', { pagina: page });
    } else if (DOWNLOAD.test(url.pathname)) {
      track('download', { arquivo: url.pathname.split('/').pop(), pagina: page });
    } else if (host !== here) {
      track('link-externo', { dominio: host, pagina: page });
    }
  }

  document.addEventListener('click', onLink, true);
  // clic con la rueda del ratón (abrir en pestaña nueva): los navegadores lo emiten como auxclick
  document.addEventListener('auxclick', function (ev) { if (ev.button === 1) onLink(ev); }, true);

  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    track('envio-formulario', { pagina: location.pathname, formulario: (f && (f.id || f.getAttribute('name'))) || '' });
  }, true);
})();
