import { scrollUnlocked } from "@/lib/scroll";

// Pictures below the first screen come in through one queue instead of the
// browser's lazy loading. The first section after the hero (About, its
// pictures marked early) comes in as soon as the hero's photograph is in:
// during the intro, at low priority, so it is there when the scroll unlocks.
// Nothing else starts before the page has loaded and the intro is over: until
// then the page's start and the intro's frames have the network and the main
// thread to themselves (and the page cannot be scrolled anyway). Then, in
// page order, a few at a time, at low priority; a section within `near`
// screens of the screen goes to the front with all its pictures (a pinned
// section's frames too), so they are in before it is reached. Sections more
// than `far` screens past the first screen join only after the visitor's
// first move. One picture is decoded at a time, with a frame between two.
// The queue hands each <img> its own srcset, and its <picture>'s phone cut
// (components/ui/QueuedImage): what comes in is exactly the file the <img>
// picks, never a second size of it.
// Nothing is ever left out: a picture slower than `loadWait` keeps loading on
// its own while the queue moves on (otherwise a slot frees only once a
// picture is in, so no more than `inFlight` files load at once); if the queue
// fails, every picture it still holds goes to the browser's lazy loading; if
// the script never runs, IMAGE_FALLBACK_SCRIPT (in <head>) or <noscript> does
// the same.
const QUEUE = {
  inFlight: { touch: 2, other: 3 }, // pictures loading at once
  near: 2.5, // screens: a section this close goes to the front
  earlyWait: 5000, // ms, at most, the early pictures wait for the hero's
  far: 3, // screens past the first screen: from there on, only after the first move
  loadWait: 20000, // ms a picture may take to come in before the queue moves on
  decodeWait: 3000, // ms a decode may take before the next one starts
  fallbackAfter: 3000, // ms after the page's load without the queue: the browser takes over
};
// The visitor's first move of any of these lets the far sections in.
const FIRST_MOVES = ["pointerdown", "pointermove", "wheel", "keydown", "scroll"] as const;
const WAITING = "data-queue"; // on an <img> the queue has not given its srcset yet
const RUNNING = "data-image-queue"; // on <html> once the queue's script runs

// Without the queue's script (it failed to load or to start), the browser's
// lazy loading takes every picture still waiting.
// (Each <picture>'s source before its <img>: in document order.)
export const IMAGE_FALLBACK_SCRIPT = `addEventListener("load",function(){setTimeout(function(){if(document.documentElement.hasAttribute("${RUNNING}"))return;document.querySelectorAll("[${WAITING}]").forEach(function(e){e.removeAttribute("${WAITING}");e.srcset=e.dataset.srcset})},${QUEUE.fallbackAfter})})`;

const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
const pageLoaded = () =>
  document.readyState === "complete"
    ? Promise.resolve()
    : new Promise<void>((resolve) => addEventListener("load", () => resolve(), { once: true }));

// Hidden by a style (the other layout's or the other motion setting's copy, a
// page kept in the background), not by the `hidden` attribute a script
// lifts: left to the lazy loading, which fetches it only if it ever shows.
function hiddenByStyle(img: HTMLImageElement) {
  for (let el: HTMLElement | null = img; el; el = el.parentElement) {
    if (!el.hidden && getComputedStyle(el).display === "none") return true;
  }
  return false;
}

// Gives the <img> its srcset, its <picture>'s phone cut first. Lazy: the
// browser fetches it when near the screen; eager: now (the queue's turn).
function release(img: HTMLImageElement, loading: "lazy" | "eager", priority: "low" | "auto" = "auto") {
  for (const source of img.parentElement?.querySelectorAll<HTMLSourceElement>(`source[${WAITING}]`) ?? []) {
    source.removeAttribute(WAITING);
    source.srcset = source.dataset.srcset ?? "";
  }
  img.removeAttribute(WAITING);
  img.loading = loading;
  img.fetchPriority = priority;
  img.srcset = img.dataset.srcset ?? "";
}

// Resolves once the picture is in, or failed, or `loadWait` has gone by.
function arrive(img: HTMLImageElement, priority: "low" | "auto") {
  const arrived = new Promise<void>((resolve) => {
    img.addEventListener("load", () => resolve(), { once: true });
    img.addEventListener("error", () => resolve(), { once: true });
  });
  release(img, "eager", priority);
  return Promise.race([arrived, pause(QUEUE.loadWait)]);
}

// Runs for the whole visit: pictures of every page shown later join as
// they enter the document.
export function startImageQueue() {
  document.documentElement.setAttribute(RUNNING, "");
  const limit = matchMedia("(pointer: coarse)").matches ? QUEUE.inFlight.touch : QUEUE.inFlight.other;
  // Data saver: only what comes near.
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  const waiting: HTMLImageElement[] = []; // page order
  const held: HTMLImageElement[] = []; // in far sections, until the first move
  const first = new Set<HTMLImageElement>(); // in a section near the screen
  let moved = false;
  let running = 0;
  let stopped = false;
  let decoding = Promise.resolve();

  const fail = () => {
    stopped = true;
    for (const img of document.querySelectorAll<HTMLImageElement>(`img[${WAITING}]`)) release(img, "lazy");
  };

  // One decode at a time, a frame between two.
  const decodeInTurn = (img: HTMLImageElement) => {
    decoding = decoding.then(async () => {
      await Promise.race([img.decode().catch(() => {}), pause(QUEUE.decodeWait)]);
      await nextFrame();
    });
  };

  const next = () => {
    const near = waiting.findIndex((img) => first.has(img));
    const at = near >= 0 ? near : saveData ? -1 : 0;
    return at < 0 ? undefined : waiting.splice(at, 1)[0];
  };

  const pump = () => {
    if (stopped) return;
    try {
      while (running < limit) {
        const img = next();
        if (!img) return;
        if (!img.isConnected || !img.hasAttribute(WAITING)) continue;
        running++;
        const priority = first.delete(img) ? "auto" : "low";
        void arrive(img, priority).then(() => {
          running--;
          pump();
          decodeInTurn(img);
        });
      }
    } catch {
      fail();
    }
  };

  const nearSection = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        nearSection.unobserve(target);
        for (const img of waiting) if (target.contains(img)) first.add(img);
      }
      pump();
    },
    { rootMargin: `${QUEUE.near * 100}% 0px` },
  );

  const add = (imgs: Iterable<HTMLImageElement>) => {
    // All read first, then written: a write between two reads would have the
    // styles worked out again for each.
    const fresh = [...imgs].filter((img) => !waiting.includes(img) && !held.includes(img));
    const sections = fresh.map((img) => img.closest("section, footer") ?? img);
    const hidden = fresh.map(hiddenByStyle);
    const farFrom = (1 + QUEUE.far) * innerHeight;
    const far = sections.map((section) => !moved && section.getBoundingClientRect().top + scrollY > farFrom);
    fresh.forEach((img, i) => {
      if (hidden[i]) return release(img, "lazy");
      if (far[i]) return held.push(img);
      const after = waiting.findIndex((other) => img.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING);
      waiting.splice(after < 0 ? waiting.length : after, 0, img);
      nearSection.observe(sections[i]);
    });
  };

  const entering = new MutationObserver((records) => {
    try {
      const found: HTMLImageElement[] = [];
      for (const { addedNodes } of records) {
        for (const node of addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(`img[${WAITING}]`)) found.push(node as HTMLImageElement);
          found.push(...node.querySelectorAll<HTMLImageElement>(`img[${WAITING}]`));
        }
      }
      if (!found.length) return;
      add(found);
      pump();
    } catch {
      fail();
    }
  });

  const firstMove = () => {
    for (const type of FIRST_MOVES) removeEventListener(type, firstMove);
    moved = true;
    try {
      add(held.splice(0));
      pump();
    } catch {
      fail();
    }
  };

  // A move during the intro counts too.
  for (const type of FIRST_MOVES) addEventListener(type, firstMove, { once: true, passive: true });

  // The early pictures: once the hero's photograph (fetchpriority high) is in.
  const hero = [...document.querySelectorAll<HTMLImageElement>('img[fetchpriority="high"]')];
  void Promise.race([Promise.all(hero.map((img) => img.decode().catch(() => {}))), pause(QUEUE.earlyWait)]).then(
    () => {
      if (stopped) return;
      try {
        add(document.querySelectorAll<HTMLImageElement>(`img[${WAITING}="early"]`));
        pump();
      } catch {
        fail();
      }
    },
  );

  void Promise.all([pageLoaded(), scrollUnlocked()]).then(() => {
    if (stopped) return;
    try {
      add(document.querySelectorAll<HTMLImageElement>(`img[${WAITING}]`));
      entering.observe(document.body, { childList: true, subtree: true });
      pump();
    } catch {
      fail();
    }
  });

  return () => {
    stopped = true;
    entering.disconnect();
    nearSection.disconnect();
    for (const type of FIRST_MOVES) removeEventListener(type, firstMove);
  };
}
