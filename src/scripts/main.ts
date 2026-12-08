import { rpc, supabaseReady } from './supabase';

const lang = (document.body.dataset.lang === 'en' ? 'en' : 'es') as 'es' | 'en';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Devi ---------- */
const devis = [...document.querySelectorAll<HTMLElement>('[data-devi]')];
devis.forEach((d) => {
  const phrases: string[] = JSON.parse(d.dataset.phrases || '[]');
  const bubble = d.querySelector<HTMLElement>('.devi-bubble');
  let i = 0;
  let joyT = 0;
  let talkT = 0;
  const say = (text?: string, ms = 2600) => {
    if (!bubble) return;
    if (text) bubble.textContent = text;
    d.classList.add('talk');
    clearTimeout(talkT);
    talkT = window.setTimeout(() => d.classList.remove('talk'), ms);
  };
  const excite = () => {
    if (!reduce) {
      d.classList.remove('joy');
      void d.offsetWidth; // reinicia la animación
      d.classList.add('joy');
      clearTimeout(joyT);
      joyT = window.setTimeout(() => d.classList.remove('joy'), 900);
    }
    if (phrases.length) { say(phrases[i % phrases.length]); i++; }
  };
  d.querySelector('.devi-btn')?.addEventListener('click', excite);
  d.querySelector('.devi-btn')?.addEventListener('pointerenter', (e: Event) => { if ((e as PointerEvent).pointerType === 'mouse') excite(); });
  if (d.classList.contains('devi--hero')) { i = 1; setTimeout(() => say(phrases[0], 3200), 700); }
});

// Devi del hero voltea a ver el botón de red social que tiene el mouse o el foco.
const heroDevi = document.querySelector<HTMLElement>('.devi--hero');
if (heroDevi) {
  const look = (target: Element | null) => {
    if (!target) { heroDevi.style.removeProperty('--ex'); heroDevi.style.removeProperty('--ey'); heroDevi.querySelector<HTMLElement>('.devi-look')!.style.rotate = ''; return; }
    const a = heroDevi.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height * 0.3);
    const len = Math.hypot(dx, dy) || 1;
    const k = a.width / 277; // los ojos se mueven unos pixeles dentro de la pantalla
    heroDevi.style.setProperty('--ex', `${((dx / len) * 9 * k).toFixed(1)}px`);
    heroDevi.style.setProperty('--ey', `${((dy / len) * 5 * k).toFixed(1)}px`);
    heroDevi.querySelector<HTMLElement>('.devi-look')!.style.rotate = reduce ? '' : `${((dx / len) * 5).toFixed(1)}deg`;
  };
  document.querySelectorAll('#hero-social a').forEach((a) => {
    a.addEventListener('pointerenter', () => look(a));
    a.addEventListener('focus', () => look(a));
    a.addEventListener('pointerleave', () => look(null));
    a.addEventListener('blur', () => look(null));
  });
}

// Devi guía: entra con rebote al llegar a su sección.
if (!reduce && 'IntersectionObserver' in window) {
  const dio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const d = e.target as HTMLElement;
    d.classList.remove('pre');
    d.classList.add('enter');
    dio.unobserve(d);
  }), { threshold: 0.6 });
  devis.filter((d) => d.classList.contains('devi--guide')).forEach((d) => {
    if (d.getBoundingClientRect().top > innerHeight * 0.9) { d.classList.add('pre'); dio.observe(d); }
  });
}

/* ---------- Menú móvil ---------- */
const burger = document.getElementById('burger') as HTMLButtonElement | null;
const mnav = document.getElementById('mnav');
function menu(open: boolean) {
  if (!burger || !mnav) return;
  mnav.hidden = !open;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', (open ? burger.dataset.close : burger.dataset.open) ?? '');
}
burger?.addEventListener('click', () => menu(!!mnav?.hidden));
mnav?.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) menu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav && !mnav.hidden) { menu(false); burger?.focus(); } });

/* ---------- Revelado al hacer scroll ---------- */
const ring = document.getElementById('ring');
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    // Escalonado corto entre hermanos que entran juntos (70 ms, máximo 280 ms).
    const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('rv')) : [];
    el.style.setProperty('--d', `${Math.min(Math.max(sibs.indexOf(el), 0) * 70, 280)}ms`);
    el.classList.add('reveal');
    el.classList.remove('pre');
    el.addEventListener('transitionend', () => { el.classList.remove('reveal'); el.style.removeProperty('--d'); }, { once: true });
    if (ring && el.contains(ring)) ring.classList.add('go');
    io.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll('.rv').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); }
    else if (ring && el.contains(ring)) ring.classList.add('go');
  });
} else ring?.classList.add('go');

/* ---------- "Elegir" en paquetes preselecciona el tipo ---------- */
document.querySelectorAll<HTMLElement>('[data-pick]').forEach((a) => a.addEventListener('click', () => {
  const r = document.querySelector<HTMLInputElement>(`input[name="tipo"][value="${a.dataset.pick}"]`);
  if (r) r.checked = true;
}));

/* ---------- Analítica propia (sin cookies ni identificadores guardados en el navegador) ----------
   El servidor agrupa las visitas con un hash diario que no se puede revertir. */
function clientInfo() {
  const ua = navigator.userAgent;
  const device = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android/i.test(ua) ? 'mobile' : 'desktop';
  const browser = /Edg/i.test(ua) ? 'Edge' : /Chrome/i.test(ua) ? 'Chrome' : /Safari/i.test(ua) ? 'Safari' : /Firefox/i.test(ua) ? 'Firefox' : 'Otro';
  const os = /Windows/i.test(ua) ? 'Windows' : /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iOS' : /Mac/i.test(ua) ? 'macOS' : /Linux/i.test(ua) ? 'Linux' : 'Otro';
  return { device, browser, os };
}
function track(event: 'page_view' | 'lead') {
  if (!supabaseReady) return;
  const q = new URLSearchParams(location.search);
  const info = clientInfo();
  let referrer = '';
  try { referrer = document.referrer ? new URL(document.referrer).hostname : ''; } catch { /* sin referrer */ }
  if (referrer === location.hostname) referrer = '';
  void rpc('track_event', {
    p_event: event,
    // ID desechable por carga de página (no se guarda); el servidor lo reemplaza por su hash diario.
    p_visitor_id: crypto.randomUUID(),
    p_session_id: crypto.randomUUID(),
    p_path: location.pathname,
    p_lang: lang,
    p_referrer: referrer || null,
    p_utm_source: q.get('utm_source'),
    p_utm_medium: q.get('utm_medium'),
    p_utm_campaign: q.get('utm_campaign'),
    p_device: info.device,
    p_browser: info.browser,
    p_os: info.os,
    p_screen_width: screen.width,
  }).catch(() => {});
}
track('page_view');

/* ---------- Textos y redes editables desde Supabase ---------- */
type SiteContent = { texts?: Record<string, string>; email?: string | null; socials?: Record<string, string> };
if (supabaseReady) {
  rpc<SiteContent>('get_site_content', { p_lang: lang }).then((c) => {
    if (!c) return;
    Object.entries(c.texts ?? {}).forEach(([key, value]) => {
      document.querySelectorAll<HTMLElement>(`[data-edit="${key}"]`).forEach((el) => { if (value) el.textContent = value; });
    });
    if (c.email) document.querySelectorAll<HTMLAnchorElement>('[data-edit-email]').forEach((a) => { a.href = `mailto:${c.email}`; a.textContent = c.email!; });
    // Redes: si se configuran en /admin, reemplazan los enlaces por defecto.
    Object.entries(c.socials ?? {}).forEach(([name, url]) => {
      if (!/^https:\/\//.test(url)) return;
      document.querySelectorAll<HTMLAnchorElement>(`a[data-social="${name}"]`).forEach((a) => { a.href = url; });
    });
  }).catch(() => {});
}

/* ---------- Formulario de contacto ---------- */
const form = document.getElementById('contacto') as HTMLFormElement | null;
const loadedAt = Date.now();
if (form) {
  const d = form.dataset;
  const err = document.getElementById('ferr') as HTMLElement;
  const btn = document.getElementById('fbtn') as HTMLButtonElement;
  const val = (id: string) => (document.getElementById(id) as HTMLInputElement).value.trim();
  const emailOk = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
  const showErr = (msg: string) => { err.textContent = msg; err.hidden = false; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad: string[] = [];
    ['nombre', 'correo', 'mensaje'].forEach((id) => {
      const el = document.getElementById(id) as HTMLInputElement;
      const ok = !!el.value.trim() && (id !== 'correo' || emailOk(el.value.trim()));
      el.parentElement!.classList.toggle('bad', !ok);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok) bad.push(id);
    });
    if (bad.length) {
      showErr(bad.includes('correo') && val('correo') ? d.errEmail! : d.errMissing!);
      document.getElementById(bad[0])!.focus();
      return;
    }
    let last = 0;
    try { last = Number(localStorage.getItem('ddc-last-lead') ?? 0); } catch { /* sin storage */ }
    if (Date.now() - last < 60_000) { showErr(d.errWait!); return; }

    err.hidden = true;
    btn.disabled = true; btn.textContent = d.sending!;
    const tipo = (form.querySelector('input[name="tipo"]:checked') as HTMLInputElement | null)?.value ?? 'No sé';
    try {
      if (!supabaseReady) throw new Error('Supabase no configurado');
      await rpc('submit_lead', {
        p_name: val('nombre'),
        p_email: val('correo'),
        p_phone: val('telefono') || null,
        p_business: val('negocio') || null,
        p_project_type: tipo,
        p_message: val('mensaje'),
        p_lang: lang,
        p_page: location.pathname,
        p_hp: val('sitio_web') || null,
        p_elapsed_ms: Date.now() - loadedAt,
      });
      try { localStorage.setItem('ddc-last-lead', String(Date.now())); } catch { /* sin storage */ }
      track('lead');
      const name = val('nombre').split(' ')[0];
      (document.getElementById('done-txt') as HTMLElement).textContent = d.thanks!.replace('{n}', name).replace('{e}', val('correo'));
      (document.getElementById('fields') as HTMLElement).hidden = true;
      (document.getElementById('done') as HTMLElement).hidden = false;
      (document.getElementById('done-h') as HTMLElement).focus({ preventScroll: true });
      form.reset();
    } catch (ex) {
      const msg = ex instanceof Error && /espera|wait/i.test(ex.message) ? d.errWait! : d.errSend!;
      showErr(msg);
    } finally {
      btn.disabled = false; btn.textContent = d.send!;
    }
  });
}
