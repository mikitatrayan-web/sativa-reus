'use strict';

/* ── Navbar ──────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Mobile menu ─────────────────────── */
const menuBtn    = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

/* ── Hero parallax ───────────────────── */
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  if (window.scrollY < window.innerHeight) {
    heroBg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.25}px)`;
  }
}, { passive: true });

/* ── Scroll reveal ───────────────────── */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ── Stagger grid children ───────────── */
const staggerIo = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      [...e.target.children].forEach((child, i) => {
        setTimeout(() => child.classList.add('visible'), i * 80);
      });
      staggerIo.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.amenities-grid, .events-grid, .reviews-grid').forEach(el => {
  [...el.children].forEach(c => c.classList.add('reveal'));
  staggerIo.observe(el);
});

/* ── Gallery lightbox ────────────────── */
const items    = Array.from(document.querySelectorAll('.gallery-item'));
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbCtr    = document.getElementById('lb-counter');
let   current  = 0;

const openLb  = i  => { current = i; lbImg.src = items[i].src; lbCtr.textContent = `${i+1} / ${items.length}`; lightbox.classList.remove('lb-hidden'); document.body.style.overflow = 'hidden'; };
const closeLb = () => { lightbox.classList.add('lb-hidden'); document.body.style.overflow = ''; };
const prevImg = () => openLb((current - 1 + items.length) % items.length);
const nextImg = () => openLb((current + 1) % items.length);

items.forEach((img, i) => img.addEventListener('click', () => openLb(i)));
document.getElementById('lb-close').addEventListener('click', closeLb);
document.getElementById('lb-prev').addEventListener('click', prevImg);
document.getElementById('lb-next').addEventListener('click', nextImg);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('lb-hidden')) return;
  if (e.key === 'Escape')     closeLb();
  if (e.key === 'ArrowLeft')  prevImg();
  if (e.key === 'ArrowRight') nextImg();
});

/* ── Contact form ────────────────────── */
document.getElementById('contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('[type=submit]');
  btn.textContent = 'Application Sent ✓';
  btn.style.background = '#1d8a75';
  btn.disabled = true;
  e.target.reset();
});
