import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Sets up the page animations and returns a cleanup function. */
export function initAnimations(root: HTMLElement): () => void {
  const mm = gsap.matchMedia(root);
  const all = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T & HTMLElement>(s));

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.1 } })
      .from('.hero .giant', { yPercent: 70, opacity: 0 })
      .from('.portrait img', { yPercent: 40, scale: 0.7, opacity: 0 }, '-=0.8')
      .from('.hero-side > *, .top', { y: 40, opacity: 0, stagger: 0.1 }, '-=0.7');

    // the About text lights up word by word
    gsap.from('.reveal-text span', { opacity: 0.12, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: '.reveal-text', start: 'top 85%', end: 'top 35%', scrub: true } });

    all('section:not(.hero) h2.giant, .skills, .service, .more-row').forEach(el => gsap.from(el, {
      y: 70, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));

    // the outlined "Projects" title fills in as you scroll
    gsap.fromTo('.projects h2.giant', { color: 'rgba(255,255,255,0)' }, { color: '#fff', ease: 'none',
      scrollTrigger: { trigger: '.projects', start: 'top 80%', end: 'top 20%', scrub: true } });

    // each project card shrinks back as the next one stacks on top
    const cards = all('.stack-card');
    // a card dims only once the next one actually starts to cover it
    if (matchMedia('(min-width: 769px) and (min-height: 621px)').matches) cards.slice(0, -1).forEach((card, i) => gsap.to(card, { scale: 0.95, filter: 'brightness(0.7)', ease: 'none',
      scrollTrigger: { trigger: cards[i + 1], start: () => `top ${parseFloat(getComputedStyle(card).top) + card.offsetHeight}px`,
        end: () => `top ${parseFloat(getComputedStyle(cards[i + 1]).top)}px`, scrub: true, invalidateOnRefresh: true } }));

    gsap.from('.blocks i', { y: 90, rotation: 180, stagger: 0.07, ease: 'back.out(2)',
      scrollTrigger: { trigger: 'footer', start: 'top 80%' } });

    // the photo and main button lean towards the mouse
    const magnets = all('[data-magnet]').map(el => [el, gsap.quickTo(el, 'x', { duration: 0.6 }), gsap.quickTo(el, 'y', { duration: 0.6 })] as const);
    const pull = (e: PointerEvent) => magnets.forEach(([el, x, y]) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < r.width;
      x(near ? dx * 0.18 : 0); y(near ? dy * 0.18 : 0);
    });
    // the head turns to look towards the mouse
    const face = root.querySelector('.portrait img')!;
    gsap.set(face, { transformPerspective: 900 });
    const turnY = gsap.quickTo(face, 'rotationY', { duration: 0.5 }), turnX = gsap.quickTo(face, 'rotationX', { duration: 0.5 });
    const roll = gsap.quickTo(face, 'rotation', { duration: 0.7 });
    const look = (e: PointerEvent) => {
      const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
      turnY(dx * 34); turnX(dy * -22); roll(dx * 5);
    };
    if (matchMedia('(pointer: fine)').matches) {
      window.addEventListener('pointermove', pull);
      window.addEventListener('pointermove', look);
    }

    // cursor: a dot that follows the mouse and a ring that trails behind (mouse only)
    let removeCursor = () => {};
    if (window.matchMedia('(pointer: fine)').matches) {
      const follow = (s: string, duration: number) => {
        gsap.set(s, { xPercent: -50, yPercent: -50 });
        return [gsap.quickTo(s, 'x', { duration, ease: 'power3' }), gsap.quickTo(s, 'y', { duration, ease: 'power3' })];
      };
      const [dx, dy] = follow('.cursor-dot', 0.08), [rx, ry] = follow('.cursor-ring', 0.35);
      const html = document.documentElement;
      const move = (e: PointerEvent) => {
        html.classList.add('cursor-on');
        html.classList.toggle('cursor-hover', !!(e.target as Element).closest('a, button, .stack-card'));
        dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      };
      window.addEventListener('pointermove', move);
      removeCursor = () => {
        window.removeEventListener('pointermove', move);
        html.classList.remove('cursor-on', 'cursor-hover');
      };
    }

    gsap.to('.progress-line', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    return () => { removeCursor(); window.removeEventListener('pointermove', pull); window.removeEventListener('pointermove', look); };
  });

  // Highlight the current section in the navbar (works with reduced motion too)
  // one pill slides to the hovered link, or back to the current section
  const list = root.querySelector<HTMLElement>('.links')!;
  const pill = list.querySelector<HTMLElement>('.indicator')!;
  const slide = (link = list.querySelector<HTMLElement>('.current')) => {
    pill.style.opacity = link ? '1' : '0';
    if (!link) return;
    const a = link.getBoundingClientRect(), b = list.getBoundingClientRect();
    pill.style.width = `${a.width}px`;
    pill.style.height = `${a.height}px`;
    pill.style.transform = `translate(${a.left - b.left}px, ${a.top - b.top}px)`;
  };
  const over = (e: Event) => { const l = (e.target as Element).closest<HTMLElement>('.nav-link'); if (l) slide(l); };
  const out = () => slide();
  list.addEventListener('pointerover', over);
  list.addEventListener('pointerleave', out);
  const spy = gsap.context(() => {
    all<HTMLAnchorElement>('.top .nav-link').forEach(link => {
      const section = root.querySelector(link.hash);
      if (section) ScrollTrigger.create({ trigger: section, start: 'top 50%', end: 'bottom 50%', onToggle: t => { link.classList.toggle('current', t.isActive); slide(); } });
    });
  }, root);
  ScrollTrigger.refresh();

  return () => {
    list.removeEventListener('pointerover', over);
    list.removeEventListener('pointerleave', out);
    spy.revert();
    mm.revert();
  };
}
