/*
 * ============================================================
 *  SCROLL-REVEAL.JS — Scroll Reveal Animations + Skill Bars
 * ============================================================
 *
 *  Uses IntersectionObserver to add .visible to .reveal elements
 *  as they scroll into view, triggering CSS fade-in/slide-in.
 *
 *  Also animates skill bars (.skill-bar-fill) using their
 *  data-width attribute when they become visible.
 *
 *  CLASSES USED:
 *  • .reveal         → fade up on scroll
 *  • .reveal.left    → slide in from left
 *  • .reveal.right   → slide in from right
 *  • .delay-1 to .delay-5 → stagger delays
 *
 * ============================================================
 */

const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Animate skill bars within this revealed element
            entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width + '%';
            });
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// Also animate skill bars individually when they scroll into view
document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const parent = bar.closest('.reveal');
    if (!parent) return;
    const skillObs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            setTimeout(() => bar.style.width = bar.dataset.width + '%', 300);
        }
    }, { threshold: 0.5 });
    skillObs.observe(bar);
});
