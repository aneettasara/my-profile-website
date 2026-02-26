/*
 * ============================================================
 *  ACTIVE-NAV.JS — Highlight Active Navigation Link on Scroll
 * ============================================================
 *
 *  As you scroll through the page, this script detects which
 *  section is currently in view and highlights the matching
 *  nav link by changing its color to --leaf.
 *
 * ============================================================
 */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current
            ? 'var(--leaf)' : '';
    });
});
