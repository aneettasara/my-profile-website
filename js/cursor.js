/*
 * ============================================================
 *  CURSOR.JS — Custom Cursor (dot + ring)
 * ============================================================
 *
 *  Creates a small green dot that follows the mouse exactly,
 *  and a larger ring that follows with a smooth lag.
 *  Links and buttons trigger a "hover" effect on the ring.
 *
 *  TO DISABLE: Remove the <script src="js/cursor.js"> from
 *  index.html and remove `cursor: none;` from body in styles.css
 *
 * ============================================================
 */

const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
});

function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
  requestAnimationFrame(animRing);
}
animRing();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hover'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
});
