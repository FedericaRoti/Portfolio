// Il nastro dei progetti scorre da destra a sinistra mentre si scorre in verticale; poi Metodo e Contatti entrano dal basso
import { gsap, ScrollTrigger } from './scroll';
import { aggiornaTono } from './tono';
import { NASTRO } from '../config';

// Il pannello del Bosco è largo più schermi: il palco si sposta quanto il nastro, in senso opposto, e quindi sta fermo.
// Nel frattempo ogni capitolo sale a coprire il precedente e la sua seconda schermata copre la prima
function racconta(storia: HTMLElement, move: gsap.core.Tween) {
  const corsa = { trigger: storia, containerAnimation: move, start: 'left left', end: 'right right', scrub: true, invalidateOnRefresh: true };
  gsap.to(storia.querySelector('.storia-palco'), { x: () => storia.offsetWidth - innerWidth, ease: 'none', scrollTrigger: { ...corsa } });
  const capitoli = storia.querySelectorAll<HTMLElement>('.capitolo');
  const tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: aggiornaTono, scrollTrigger: { ...corsa } });
  const intero = 'inset(0% 0% 0% 0%)';
  capitoli.forEach((c, i) => {
    if (i) {
      tl.fromTo(c, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: intero, duration: .3 }, i - .15);
      tl.from(c.querySelectorAll('.giant, .info, .vista'), { y: 90, duration: .3, stagger: .03 }, i - .12);
    }
    const seconda = c.querySelector('.vista img + img');
    if (seconda) tl.fromTo(seconda, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: intero, duration: .2 }, i + .4);
  });
  tl.to({}, { duration: capitoli.length }, 0);
}

// Le copie del nome partono sovrapposte al titolo e si staccano a cascata
function riecheggia(eco: Element, trigger: ScrollTrigger.Vars) {
  const copie = eco.querySelectorAll<HTMLElement>('span');
  const titolo = eco.parentElement!.querySelector<HTMLElement>('.giant')!;
  gsap.from(copie, {
    x: (_, el: HTMLElement) => titolo.offsetLeft - el.offsetLeft,
    y: (_, el: HTMLElement) => titolo.offsetTop - el.offsetTop,
    ease: 'none',
    scrollTrigger: { ...trigger, scrub: .4, invalidateOnRefresh: true },
  });
}

export function initNastro() {
  // gsap.matchMedia crea e smonta da solo le animazioni quando la condizione cambia (per esempio ridimensionando)
  gsap.matchMedia().add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    const track = document.querySelector<HTMLElement>('.track')!;
    const distanza = () => track.scrollWidth - innerWidth;
    const move = gsap.to(track, {
      x: () => -distanza(),
      ease: 'none',
      onUpdate: aggiornaTono,
      scrollTrigger: {
        trigger: '#viaggio',
        // Senza pin il default sarebbe 'top bottom': il nastro partirebbe prima che il pannello riempia lo schermo
        start: 'top top',
        // Con Lenis lo scroll è già morbido: scrub breve, altrimenti il nastro sembra in ritardo
        scrub: .3,
        end: () => '+=' + distanza() * NASTRO.lunghezza,
        invalidateOnRefresh: true,
      },
    });
    // Il blocco è un ScrollTrigger a parte, più lungo dello spostamento: a fine corsa il nastro resta fermo sull'ultimo pannello.
    // Allungare l'animazione stessa non va bene: i trigger con containerAnimation: move assumono che sia lineare per tutta la durata.
    ScrollTrigger.create({
      trigger: '#viaggio',
      pin: true,
      end: () => '+=' + (distanza() * NASTRO.lunghezza + innerHeight * NASTRO.sosta),
      invalidateOnRefresh: true,
    });
    document.querySelectorAll<HTMLElement>('.track .storia').forEach(s => racconta(s, move));
    document.querySelectorAll('.track .eco').forEach(e => {
      riecheggia(e, { trigger: e.closest('.panel'), containerAnimation: move, start: 'left 85%', end: 'left 0%' });
    });
    // Le parole giganti e le immagini viaggiano a velocità diverse dal pannello: profondità
    document.querySelectorAll<HTMLElement>('.track .panel:not(.storia) .giant').forEach(g => {
      gsap.fromTo(g, { xPercent: 14 }, { xPercent: -14, ease: 'none', scrollTrigger: { trigger: g.closest('.panel'), containerAnimation: move, start: 'left right', end: 'right left', scrub: true } });
    });
    document.querySelectorAll<HTMLElement>('.track .media').forEach(m => {
      gsap.fromTo(m, { xPercent: 12, rotate: 2 }, { xPercent: -6, rotate: -1, ease: 'none', scrollTrigger: { trigger: m.closest('.panel'), containerAnimation: move, start: 'left right', end: 'right left', scrub: true } });
    });
  });

  // Metodo: le parole entrano una alla volta da sinistra; Contatti: la parola gigante scivola appena
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.from('.method .stack li', { xPercent: -14, opacity: 0, ease: 'none', stagger: .25, scrollTrigger: { trigger: '.method', start: 'top 85%', end: 'top 15%', scrub: .6 } });
  gsap.fromTo('.contact .giant', { xPercent: 8 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: .6 } });
}
