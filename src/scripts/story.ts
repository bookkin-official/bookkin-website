// The photos and copy occupy separate layers so the store link never moves.
export function setupStory(root: HTMLElement, motion: MediaQueryList) {
  const controls = root.querySelector<HTMLElement>(".scene-controls")!;
  const playback = controls.querySelector<HTMLButtonElement>(".playback")!;
  const counter = controls.querySelector<HTMLElement>("[data-number]")!;
  const status = controls.querySelector<HTMLElement>("[role=status]")!;
  const progress = controls.querySelector<HTMLElement>(".timer span")!;
  // Offscreen slides stay out of the network queue until the first scene has painted.
  const stack = root.querySelector(".scenery")!;
  const templates = [...stack.querySelectorAll("template")];
  const load = (i: number) => {
    if (i === 0 || !templates[i - 1]?.isConnected) return;
    const template = templates[i - 1];
    template.replaceWith(template.content);
  };
  const layers = root.querySelectorAll<HTMLElement>(
    ".scene-layers [data-scene]",
  );
  const photos = [
    stack.querySelector("img")!,
    ...templates.map((t) => t.content.querySelector("img")!),
  ];
  const titles = root.querySelectorAll<HTMLElement>("h1 [data-scene]");
  const duration = 7000;
  let index = 0;
  let playing = !motion.matches;
  let visible = true;
  let timer: Animation | undefined;
  let request = 0;
  let prefetch = 0;

  function sync() {
    playback.setAttribute(
      "aria-label",
      (playing ? playback.dataset.pause : playback.dataset.play)!,
    );
    playback.classList.toggle("paused", !playing);
    playback.hidden = motion.matches;
    clearTimeout(prefetch);
    if (!playing || !visible || document.hidden || motion.matches) {
      timer?.pause();
      return;
    }
    prefetch = window.setTimeout(
      () => load((index + 1) % photos.length),
      duration / 2,
    );
    if (!timer && progress.animate) {
      timer = progress.animate(
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration, fill: "forwards" },
      );
      timer.onfinish = () => {
        if (playing && !motion.matches) void advance(1, false);
      };
    } else {
      timer?.play();
    }
  }

  async function advance(direction: number, manual = true) {
    const ticket = ++request;
    if (manual) playing = false;
    timer?.cancel();
    timer = undefined;
    if (!playing) sync();
    // Wait for a complete frame even when a visitor swipes on a slow connection.
    for (let step = 1; step < photos.length; step++) {
      const next = (index + direction * step + photos.length) % photos.length;
      load(next);
      const photo = photos[next];
      photo.loading = "eager";
      try {
        await photo.decode?.();
      } catch {
        continue;
      }
      if (ticket !== request) return;
      if (!manual && (!playing || !visible || document.hidden)) break;
      root.classList.add("changed");
      root.classList.toggle("reverse", direction < 0);
      // Leave a complete frame underneath the reveal, even on a quick reversal.
      photos.forEach((image, i) => {
        const picture = image.closest("picture")!;
        picture.classList.toggle("outgoing", i === index);
        picture.setAttribute("aria-hidden", String(i !== next));
      });
      layers.forEach((layer) => {
        layer.setAttribute(
          "aria-hidden",
          String(Number(layer.dataset.scene) !== next),
        );
      });
      index = next;
      counter.textContent = String(index + 1).padStart(2, "0");
      if (manual) status.textContent = titles[index].textContent!.trim();
      break;
    }
    if (ticket === request) sync();
  }
  controls
    .querySelector(".previous")!
    .addEventListener("click", () => void advance(-1));
  controls
    .querySelector(".next")!
    .addEventListener("click", () => void advance(1));
  playback.addEventListener("click", () => {
    playing = !playing;
    sync();
  });
  root.addEventListener("focusin", (event) => {
    if (
      event.target instanceof Element &&
      event.target.matches(":focus-visible")
    ) {
      playing = false;
      sync();
    }
  });
  root.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      void advance(event.key === "ArrowRight" ? 1 : -1);
    }
  });
  let start: PointerEvent | undefined;
  root.addEventListener("pointerdown", (event) => {
    if (
      !event.isPrimary ||
      event.pointerType === "mouse" ||
      (event.target instanceof Element && event.target.closest("button,a"))
    )
      return;
    start = event;
  });
  // Claim horizontal swipes so a native fling cannot swallow the next tap.
  // Leave vertical scrolling and two-finger zoom to the browser.
  root.addEventListener(
    "touchmove",
    (event) => {
      if (!start || !event.cancelable || event.touches.length !== 1) return;
      const finger = event.touches[0];
      const dx = Math.abs(finger.clientX - start.clientX);
      const dy = Math.abs(finger.clientY - start.clientY);
      if (dx > Math.max(6, 1.5 * dy)) event.preventDefault();
    },
    { passive: false },
  );
  root.addEventListener("pointercancel", () => {
    start = undefined;
  });
  root.addEventListener("pointerup", (event) => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) > Math.max(42, 1.5 * Math.abs(dy)))
      void advance(dx < 0 ? 1 : -1);
  });
  motion.addEventListener("change", () => {
    if (motion.matches) {
      playing = false;
      timer?.cancel();
      timer = undefined;
    }
    sync();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(root);
  }
  document.addEventListener("visibilitychange", sync);
  controls.hidden = false;
  sync();
}
