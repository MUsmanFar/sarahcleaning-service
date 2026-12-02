'use client';
import { useEffect } from 'react';

export function Experience() {
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const lenis = new Lenis({ anchors: { offset: -96 }, smoothWheel: true, stopInertiaOnNavigate: true, prevent: element => element.closest('dialog') !== null });
        lenis.on('scroll', ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);

        gsap.from('[data-hero-line]', { opacity: 0, y: 32, duration: 0.85, stagger: 0.115, ease: 'power3.out', clearProps: 'opacity,transform' });
        gsap.utils.toArray<HTMLElement>('main > section .section-title').forEach(title => {
          gsap.fromTo(title.children, { y: 19, opacity: 0.38 }, {
            y: 0, opacity: 1, duration: 0.62, stagger: 0.09, ease: 'power3.out',
            immediateRender: false, clearProps: 'opacity,transform',
            scrollTrigger: { trigger: title, start: 'top 88%', once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>('[data-reveal]:not(.section-title)').forEach(element => {
          if (element.getBoundingClientRect().top < innerHeight * 0.83) return;
          gsap.fromTo(element, { y: 18, opacity: 0.62 }, {
            y: 0, opacity: 1, duration: 0.56, ease: 'power2.out',
            immediateRender: false, clearProps: 'opacity,transform',
            scrollTrigger: { trigger: element, start: 'top 93%', once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>('[data-photo-reveal] .photo').forEach(photo => {
          gsap.fromTo(photo, { clipPath: 'inset(4% 4% 6% 4% round 6px)' }, {
            clipPath: 'inset(0% 0% 0% 0% round 6px)', duration: 0.8, ease: 'power3.out',
            immediateRender: false, clearProps: 'clipPath',
            scrollTrigger: { trigger: photo, start: 'top 90%', once: true },
          });
        });
        const heroPhoto = document.querySelector('.hero-photo img');
        if (heroPhoto) gsap.fromTo(heroPhoto, { yPercent: 0, scale: 1.07 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

        return () => { gsap.ticker.remove(raf); lenis.destroy(); };
      });

      const processLine = document.querySelector('.process-line');
      if (processLine) {
        const processScroll = { trigger: '.process-grid', start: 'top 84%', end: 'bottom 58%', scrub: true };
        media.add('(min-width: 651px) and (prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(processLine, { scaleX: 0.04 }, { scaleX: 1, ease: 'none', scrollTrigger: processScroll });
        });
        media.add('(max-width: 650px) and (prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(processLine, { scaleY: 0.04 }, { scaleY: 1, ease: 'none', scrollTrigger: processScroll });
        });
      }

      media.add('(min-width: 925px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const zone = document.querySelector<HTMLElement>('.room-zone');
        if (!zone) return;
        const pictures = gsap.utils.toArray<HTMLElement>('.room-visual', zone);
        const captions = gsap.utils.toArray<HTMLElement>('.room-caption', zone);
        const indicator = zone.querySelector<HTMLElement>('.room-progress-fill');
        const counter = zone.querySelector<HTMLElement>('.room-counter');
        const format = new Intl.NumberFormat(document.documentElement.lang, { minimumIntegerDigits: 2 });
        zone.classList.add('cinematic');
        const scenes = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
          trigger: zone, pin: true, start: 'center center', end: () => '+=' + Math.round(window.innerHeight * 1.65),
          scrub: 0.35, invalidateOnRefresh: true,
        } });
        gsap.set(pictures.slice(1), { autoAlpha: 0, clipPath: 'inset(10% 5% 10% 5% round 12px)' });
        gsap.set(captions.slice(1), { autoAlpha: 0, y: 14 });
        const last = pictures.length - 1;
        const progress = { value: 0 };
        scenes.to(progress, { value: last, duration: last + 0.35, onUpdate: () => {
          if (indicator) indicator.style.width = (12 + progress.value / last * 88) + '%';
          if (counter) counter.textContent = format.format(Math.round(progress.value) + 1);
        } }, 0);
        pictures.forEach((picture, i) => {
          const image = picture.querySelector('img');
          if (image) scenes.fromTo(image, { scale: 1.07, yPercent: -2 }, { scale: 1.12, yPercent: 3, duration: 1 }, i === 0 ? 0 : i - 0.55);
          if (i === 0) return;
          const offset = i - 0.62;
          scenes.to(pictures[i - 1], { autoAlpha: 0, duration: 0.65 }, offset + 0.12);
          scenes.to(picture, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.75 }, offset);
          scenes.to(captions[i - 1], { autoAlpha: 0, y: -12, duration: 0.27 }, offset);
          scenes.to(captions[i], { autoAlpha: 1, y: 0, duration: 0.36 }, offset + 0.28);
        });
        ScrollTrigger.refresh();
        return () => { zone.classList.remove('cinematic'); if (indicator) indicator.style.width = ''; if (counter) counter.textContent = format.format(1); };
      });
      cleanup = () => media.revert();
    }).catch(() => { /* Links and vertical room layouts remain available. */ });
    return () => { cancelled = true; cleanup?.(); };
  }, []);

  return null;
}
