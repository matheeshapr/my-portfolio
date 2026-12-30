import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Sets up the page animations and returns a cleanup function. */
export function initAnimations(root: HTMLElement): () => void {
  const mm = gsap.matchMedia(root);
  const all = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T & HTMLElement>(s));

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const pin = root.querySelector<HTMLElement>('.pin')!;
    const icons = all('.float');

    // 1. Opening: photo first, rings draw out, then icons burst from behind it
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.top', { yPercent: -100, duration: 0.7 })
      .from('.who > *', { y: 120, opacity: 0, scale: 0.85, duration: 1.1 }, '<0.1')
      .from('.ring', { scale: 0.2, opacity: 0, duration: 1.4, stagger: 0.15 }, '-=0.8')
      .from(icons, {
        x: (_, el: HTMLElement) => pin.clientWidth / 2 - el.offsetLeft,
        y: (_, el: HTMLElement) => pin.clientHeight / 2 - el.offsetTop,
        scale: 0, rotation: -180, opacity: 0, duration: 1.2,
        ease: 'back.out(1.4)', stagger: { each: 0.06, from: 'random' }
      }, '-=1.1');

    // 2. Endless motion
    icons.forEach((el, i) => gsap.to(el, {
      yPercent: i % 2 ? 45 : -45, rotation: i % 2 ? 9 : -9,
      duration: 2.2 + (i % 4) * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8
    }));
    all('.ring').forEach((el, i) => gsap.to(el, {
      rotation: i % 2 ? -360 : 360, duration: 30 + i * 14, ease: 'none', repeat: -1
    }));

    // 3. Scroll: photo glides left, heading assembles line by line
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1 } })
      .fromTo(pin, { '--p': 0 }, { '--p': 1, duration: 1, ease: 'power2.inOut' })
      .from('.intro > *, .hero h1 > *', { x: 140, opacity: 0, stagger: 0.08, duration: 0.5 }, 0.3);


    // sections fade up once as they come into view
    root.querySelectorAll('section:not(.hero) h2, .skills, .card-col, .mini').forEach(el => gsap.from(el, {
      y: 30, opacity: 0, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    }));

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
        html.classList.toggle('cursor-hover', !!(e.target as Element).closest('a, button, .work'));
        dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      };
      window.addEventListener('pointermove', move);
      removeCursor = () => {
        window.removeEventListener('pointermove', move);
        html.classList.remove('cursor-on', 'cursor-hover');
      };
    }

    gsap.to('.progress-line', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    return () => removeCursor();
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
