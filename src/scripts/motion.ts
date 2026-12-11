// Motion for every page (premium-site-kit attribute API, "Signature" level).
// Everything is readable without JS; html.js arms the initial states in global.css, and
// prefers-reduced-motion skips every animation and shows the content as it is.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EXPO = "expo.out";
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

declare global {
  interface Window { __lenis?: Lenis }
}

/* ── Smooth scroll ───────────────────────────────────────────────────────────── */
let lenis: Lenis | undefined;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  window.__lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  // In-page anchors go through Lenis
  $<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href")!;
      const el = id.length > 1 ? document.querySelector(id) : null;
      if (el) { e.preventDefault(); lenis!.scrollTo(el as HTMLElement, { offset: -90 }); }
    }),
  );
}

/* ── Header: solid after the top, hides going down, returns going up ─────────── */
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  let last = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 24);
    const menuOpen = document.documentElement.classList.contains("menu-open");
    header.classList.toggle("is-hidden", !menuOpen && y > 640 && y > last + 2);
    if (y < last - 2) header.classList.remove("is-hidden");
    last = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ── Menu (mobile/tablet) ───────────────────────────────────────────────────── */
const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
if (menu && openBtn && closeBtn) {
  const links = $("a", menu);
  const open = () => {
    menu.hidden = false;
    openBtn.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("menu-open");
    lenis?.stop();
    if (!reduce) gsap.fromTo(menu, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: EXPO });
    if (!reduce) gsap.fromTo($(".menu-links a", menu), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: EXPO, delay: 0.2 });
    closeBtn.focus();
  };
  const close = () => {
    const done = () => {
      menu.hidden = true;
      document.documentElement.classList.remove("menu-open");
      lenis?.start();
      openBtn.setAttribute("aria-expanded", "false");
      openBtn.focus();
    };
    if (reduce) return done();
    gsap.to(menu, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "expo.in", onComplete: done });
  };
  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const f = [closeBtn, ...links];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
}

/* ── Hero slideshow: slow crossfade with a Ken Burns drift ───────────────────── */
$("[data-slides]").forEach((box) => {
  const slides = $("[data-slide]", box);
  if (slides.length < 2) return;
  let i = 0;
  slides[0].classList.add("is-on");
  if (reduce) return;
  setInterval(() => {
    if (document.hidden) return;
    slides[i].classList.remove("is-on");
    i = (i + 1) % slides.length;
    slides[i].classList.add("is-on");
  }, 5200);
});

/* ── Accordion: animated <details> ──────────────────────────────────────────── */
$<HTMLDetailsElement>("details[data-acc]").forEach((d) => {
  const summary = d.querySelector("summary")!;
  const body = d.querySelector<HTMLElement>("[data-acc-body]")!;
  summary.addEventListener("click", (e) => {
    if (reduce) return;
    e.preventDefault();
    if (d.open) {
      gsap.to(body, { height: 0, opacity: 0, duration: 0.55, ease: "power3.inOut", onComplete: () => { d.open = false; gsap.set(body, { clearProps: "all" }); } });
    } else {
      d.open = true;
      gsap.fromTo(body, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.7, ease: EXPO, onComplete: () => { gsap.set(body, { clearProps: "all" }); } });
    }
  });
});

/* ── Gallery lightbox ───────────────────────────────────────────────────────── */
const lb = document.querySelector<HTMLDialogElement>("[data-lightbox]");
if (lb) {
  const img = lb.querySelector("img")!;
  const cap = lb.querySelector("[data-lb-cap]")!;
  const items = $<HTMLAnchorElement>("[data-lb]");
  let cur = 0;
  const show = (i: number) => {
    cur = (i + items.length) % items.length;
    const a = items[cur];
    img.src = a.href;
    img.alt = a.dataset.alt || "";
    cap.textContent = a.dataset.alt || "";
  };
  items.forEach((a, i) => a.addEventListener("click", (e) => {
    e.preventDefault(); show(i); lb.showModal(); lenis?.stop();
  }));
  lb.addEventListener("close", () => lenis?.start());
  lb.querySelector("[data-lb-close]")?.addEventListener("click", () => lb.close());
  lb.querySelector("[data-lb-prev]")?.addEventListener("click", () => show(cur - 1));
  lb.querySelector("[data-lb-next]")?.addEventListener("click", () => show(cur + 1));
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
}

/* Everything below is pure motion */
if (reduce) {
  document.documentElement.classList.add("reduced");
} else {
  initMotion();
}

function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return $(".w", el);
  const walk = (node: Node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const parts = (n.textContent || "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) frag.append(p);
          else { const s = document.createElement("span"); s.className = "w"; s.textContent = p; frag.append(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !(n as HTMLElement).classList.contains("w")) {
        const e = n as HTMLElement;
        if (e.classList.contains("script")) { e.classList.add("w"); return; }
        walk(e);
      }
    });
  };
  walk(el);
  el.dataset.splitDone = "1";
  return $(".w", el);
}

function initMotion() {
  const mm = gsap.matchMedia();

  /* Hero: the bird draws itself, the headline rises, then on scroll the side words part
     and the photo card opens to the full screen (desktop only). */
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (hero) {
    const tl = gsap.timeline({ defaults: { ease: EXPO } });
    const birdPaths = $<SVGPathElement>(".hero-bird path", hero);
    if (birdPaths.length) {
      tl.fromTo(birdPaths, { strokeDashoffset: 1, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: 0.15 }, 0)
        .to(birdPaths, { fillOpacity: 1, duration: 0.8, ease: "power1.out" }, 1.2)
        .to(birdPaths, { strokeOpacity: 0, duration: 0.6 }, 1.5);
    }
    const media = hero.querySelector<HTMLElement>("[data-hero-media]");
    const slot = hero.querySelector<HTMLElement>(".hero-slot");
    // The card = the empty slot between the two headline words, measured in px
    const cardClip = () => {
      if (!slot || !slot.offsetWidth) return "inset(0px 0px 0px 0px round 28px)";
      const h = hero.getBoundingClientRect(), r = slot.getBoundingClientRect();
      return `inset(${r.top - h.top}px ${h.right - r.right}px ${h.bottom - r.bottom}px ${r.left - h.left}px round 28px)`;
    };
    if (media) {
      const end = cardClip();
      if (slot?.offsetWidth) media.style.clipPath = end;
      const r = slot?.getBoundingClientRect();
      const mid = r && slot!.offsetWidth ? `inset(${r.top + r.height / 2 - hero.getBoundingClientRect().top}px ${innerWidth / 2}px ${hero.offsetHeight - (r.top + r.height / 2 - hero.getBoundingClientRect().top)}px ${innerWidth / 2}px round 28px)` : "inset(50% 50% 50% 50% round 28px)";
      tl.fromTo(media, { clipPath: mid }, { clipPath: end, duration: 1.6, ease: "expo.inOut" }, 0.2);
    }
    tl.to($("[data-hero-rise]", hero), { opacity: 1, y: 0, duration: 1.4, stagger: 0.1 }, 0.7);

    mm.add("(min-width: 901px)", () => {
      const st = gsap.timeline({
        scrollTrigger: { trigger: hero, start: "top top", end: "+=110%", scrub: 0.8, pin: true, anticipatePin: 1 },
        defaults: { ease: "none" },
      });
      st.fromTo(media, { clipPath: () => cardClip() }, { clipPath: "inset(0px 0px 0px 0px round 0px)", immediateRender: false }, 0);
      st.to("[data-hero-left]", { xPercent: -60, opacity: 0 }, 0)
        .to("[data-hero-right]", { xPercent: 60, opacity: 0 }, 0)
        .to("[data-hero-fade]", { opacity: 0, y: -30 }, 0)
        .fromTo("[data-hero-over]", { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 0.55);
    });
  }

  /* Inner-page openers rise in on load */
  const rises = $("[data-hero-rise]").filter((e) => !e.closest("[data-hero]"));
  if (rises.length) gsap.to(rises, { opacity: 1, y: 0, duration: 1.4, stagger: 0.1, ease: EXPO, delay: 0.15 });

  /* Reveals */
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, { opacity: 1, y: 0, duration: 1.3, ease: EXPO, stagger: 0.09, delay: 0.05 }),
  });

  /* Image wipes (upward curtain) with a slight zoom-out of the picture */
  $("[data-clip]").forEach((el) => {
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    tl.to(el, { clipPath: "inset(0% 0 0 0)", duration: 1.5, ease: "expo.inOut" });
    if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 2, ease: EXPO }, 0);
  });

  /* Parallax */
  $("[data-parallax]").forEach((el) => {
    const amt = parseFloat(el.dataset.parallax || "12");
    gsap.fromTo(el, { yPercent: -amt / 2 }, {
      yPercent: amt / 2, ease: "none",
      scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  /* Statement: words brighten as you read (Casa Momo) */
  $("[data-words]").forEach((el) => {
    const words = splitWords(el);
    gsap.fromTo(words, { opacity: 0.16 }, {
      opacity: 1, stagger: 0.08, ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
    });
  });

  /* Arch photo grows with the scroll */
  $("[data-grow]").forEach((el) => {
    const small = window.matchMedia("(max-width: 700px)").matches;
    const img = el.querySelector("img");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top 95%", end: small ? "top 25%" : "center 50%", scrub: 0.8 },
      defaults: { ease: "power2.out" },
    });
    tl.fromTo(el, { clipPath: `inset(${small ? "6% 8%" : "10% 18%"} 0% round 999px 999px 0 0)` },
      { clipPath: "inset(0% 0% 0% 0% round 999px 999px 0 0)" }, 0);
    if (img) tl.fromTo(img, { scale: 1.25, filter: "brightness(1.15) saturate(0.8)" },
      { scale: 1, filter: "brightness(1) saturate(1)" }, 0);
  });

  /* Headline lines rise in from a mask */
  $("[data-split]").forEach((el) => {
    const words = splitWords(el);
    words.forEach((w) => { w.style.display = "inline-block"; });
    gsap.from(words, {
      yPercent: 60, opacity: 0, duration: 1.3, ease: EXPO, stagger: 0.06,
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
    });
  });

  /* Care list: the sticky picture follows the item you're reading */
  $("[data-swap]").forEach((box) => {
    const imgs = $("[data-swap-img]", box);
    const items = $("[data-swap-item]", box);
    items.forEach((it, i) => {
      ScrollTrigger.create({
        trigger: it, start: "top 60%", end: "bottom 60%",
        onToggle: (s) => {
          if (!s.isActive) return;
          imgs.forEach((im, j) => im.classList.toggle("is-on", j === i));
          items.forEach((x, j) => x.classList.toggle("is-on", j === i));
        },
      });
    });
  });

  /* Journey: the flight line draws through the steps, the bird rides it */
  $("[data-flight]").forEach((box) => {
    const path = box.querySelector<SVGPathElement>("[data-flight-path]");
    if (!path) return;
    gsap.fromTo(path, { strokeDashoffset: 1 }, {
      strokeDashoffset: 0, ease: "none",
      scrollTrigger: { trigger: box, start: "top 70%", end: "bottom 70%", scrub: true },
    });
    $("[data-step]", box).forEach((s) =>
      gsap.from(s, { opacity: 0, x: 30, duration: 1.2, ease: EXPO, scrollTrigger: { trigger: s, start: "top 82%", once: true } }),
    );
  });

  /* Horizontal gallery, pinned on desktop */
  mm.add("(min-width: 901px)", () => {
    $("[data-hscroll]").forEach((box) => {
      const track = box.querySelector<HTMLElement>("[data-hscroll-track]");
      if (!track) return;
      const dist = () => Math.max(0, track.scrollWidth - box.clientWidth);
      gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: box, start: "center center", end: () => "+=" + dist(), scrub: 0.6, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
      });
    });
  });

  /* "Feel at home" pebbles: they grow, float up and fade away as you scroll past */
  $("[data-float]").forEach((el) => {
    const f = parseFloat(el.dataset.float || "20");
    const small = window.matchMedia("(max-width: 700px)").matches;
    if (small) {
      // Phones: starts as a small circle at one side, grows to a big centred photo mid-screen,
      // then shrinks and fades as it scrolls away
      const side = $("[data-float]").indexOf(el) % 2 === 0 ? -1 : 1;
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 }, defaults: { ease: "none" } })
        .fromTo(el, { xPercent: side * 32, scale: 0.42, opacity: 0.35 }, { xPercent: 0, scale: 1, opacity: 1, duration: 0.5, ease: "power1.out" })
        .to(el, { duration: 0.12 })
        .to(el, { scale: 0.7, opacity: 0, y: -40, duration: 0.38, ease: "power1.in" });
      return;
    }
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: 0.6 },
      defaults: { ease: "none" },
    });
    tl.fromTo(el, { y: f * 5, scale: 0.55, opacity: 0.4 }, { y: -f * 9, scale: 1.2, opacity: 1, duration: 0.65 })
      .to(el, { y: -f * 14, scale: 1.3, opacity: 0, duration: 0.35 });
  });

  /* Phone gallery: arrow buttons step through the swipe row */
  $("[data-g-nav]").forEach((nav) => {
    const track = nav.parentElement?.querySelector<HTMLElement>("[data-hscroll-track]");
    if (!track) return;
    const prev = nav.querySelector<HTMLButtonElement>("[data-g-prev]")!;
    const next = nav.querySelector<HTMLButtonElement>("[data-g-next]")!;
    const items = () => [...track.children].filter((c) => !c.classList.contains("g-end")) as HTMLElement[];
    const pad = () => parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    const step = (dir: 1 | -1) => {
      const x = track.scrollLeft + pad();
      const list = items().map((el) => el.offsetLeft);
      const target = dir > 0 ? list.find((l) => l > x + 4) : [...list].reverse().find((l) => l < x - 4);
      track.scrollTo({ left: (target ?? (dir > 0 ? track.scrollWidth : 0)) - pad(), behavior: "smooth" });
    };
    const update = () => {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    track.addEventListener("scroll", update, { passive: true });
    update();
  });

  /* Testimonials: arrows step through the row; "read more" only where the text is clamped */
  $("[data-rv-track]").forEach((track) => {
    const box = track.closest("section")!;
    const prev = box.querySelector<HTMLButtonElement>("[data-rv-prev]");
    const next = box.querySelector<HTMLButtonElement>("[data-rv-next]");
    const cards = () => [...track.children] as HTMLElement[];
    const pad = () => parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    const step = (dir: 1 | -1) => {
      const x = track.scrollLeft + pad();
      const list = cards().map((el) => el.offsetLeft);
      const target = dir > 0 ? list.find((l) => l > x + 4) : [...list].reverse().find((l) => l < x - 4);
      track.scrollTo({ left: (target ?? (dir > 0 ? track.scrollWidth : 0)) - pad(), behavior: "smooth" });
    };
    const update = () => {
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    prev?.addEventListener("click", () => step(-1));
    next?.addEventListener("click", () => step(1));
    track.addEventListener("scroll", update, { passive: true });
    update();
    cards().forEach((card) => {
      const text = card.querySelector<HTMLElement>("[data-rv-text]");
      const btn = card.querySelector<HTMLButtonElement>("[data-rv-more]");
      if (!text || !btn) return;
      if (text.scrollHeight > text.clientHeight + 2) btn.hidden = false;
      btn.addEventListener("click", () => {
        const open = card.classList.toggle("is-open");
        btn.textContent = open ? btn.dataset.less! : btn.dataset.more!;
      });
    });
  });

  /* Footer marquee */
  $("[data-marquee]").forEach((track) => {
    const tween = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
    ScrollTrigger.create({
      trigger: track, start: "top bottom", end: "bottom top",
      onUpdate: (s) => gsap.to(tween, { timeScale: 1 + Math.min(Math.abs(s.getVelocity()) / 400, 4), duration: 0.3, overwrite: true, onComplete: () => { gsap.to(tween, { timeScale: 1, duration: 1.2 }); } }),
    });
  });

  /* Magnetic buttons (fine pointers only) */
  if (window.matchMedia("(pointer: fine)").matches) {
    $("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.25);
        yTo((e.clientY - r.top - r.height / 2) * 0.25);
      });
      el.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
    });
  }

  // Fonts and images change heights: recompute once everything has loaded
  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
