'use strict';
const menu = document.querySelector('.menu'), nav = document.querySelector('.navlinks');
function closeMenu() { nav?.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false'); menu?.setAttribute('aria-label', 'Open menu'); }
menu?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') {
    closeMenu();
} });
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.navlinks a[href^="#"]')];
function active() { let id = sections[0]?.id; for (const s of sections) {
    if (s.getBoundingClientRect().top <= 130)
        id = s.id;
} links.forEach(a => { const yes = a.hash === '#' + id; a.classList.toggle('active', yes); if (yes)
    a.setAttribute('aria-current', 'location');
else
    a.removeAttribute('aria-current'); }); }
if (sections.length) {
    window.addEventListener('scroll', active, { passive: true });
    active();
}
// Lightweight progressive enhancements; content stays visible without JavaScript.
const header = document.querySelector('header');
function updateHeader() { header?.classList.toggle('scrolled', window.scrollY > 12); }
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reduced.matches && 'IntersectionObserver' in window) {
    const counters = document.querySelector('.counts');
    if (counters) {
        const observer = new IntersectionObserver(entries => { if (!entries.some(e => e.isIntersecting))
            return; observer.disconnect(); counters.querySelectorAll('strong').forEach(el => { const original = el.textContent.trim(), target = Number(original); if (!Number.isFinite(target))
            return; const start = performance.now(); function tick(now) { if (reduced.matches) {
            el.textContent = original;
            return;
        } const t = Math.min((now - start) / 650, 1); el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3)))).padStart(original.length, '0'); if (t < 1)
            requestAnimationFrame(tick);
        else
            el.textContent = original; } requestAnimationFrame(tick); }); }, { threshold: .35 });
        observer.observe(counters);
    }
    const reveal = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) {
        e.target.classList.add('reveal-in');
        reveal.unobserve(e.target);
    } }), { threshold: .12 });
    document.querySelectorAll('main section:not(.hero),main .featured').forEach(el => reveal.observe(el));
}
