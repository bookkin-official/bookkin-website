// Keep page scrolling native. Chapter links target real positions along the sticky section.
export function setupGallery(root: HTMLElement, motion: MediaQueryList) {
  const stage = root.querySelector<HTMLElement>(".gallery-stage")!;
  const track = root.querySelector<HTMLElement>(".gallery-track")!;
  const panels = [...root.querySelectorAll<HTMLElement>("[data-tour-panel]")];
  const stops = [...root.querySelectorAll<HTMLElement>("[data-stop]")];
  const text = panels.map((panel) =>
    panel.querySelector<HTMLElement>(".feature-copy")!,
  );
  const links = [
    ...root.querySelectorAll<HTMLAnchorElement>("[data-chapter-link]"),
  ];
  const ticker = document.querySelector<HTMLElement>(".ticker-track")!;
  const desktop = matchMedia("(min-width: 1000px) and (min-height: 680px)");
  let sticky = false;
  let last = -1;
  let frame = 0;
  let step = 0;
  let height = 0;
  let lastPage = -1;

  function render() {
    frame = 0;
    if (motion.matches) return;
    const tickerTop = ticker.getBoundingClientRect().top;
    const top = sticky ? root.getBoundingClientRect().top : 0;
    if (tickerTop < innerHeight && tickerTop > -ticker.clientHeight)
      ticker.style.transform = `translate3d(${(tickerTop - innerHeight) * 0.37}px,0,0)`;
    if (!sticky) return;
    const pos = Math.max(0, Math.min(panels.length - 1, -top / height));
    const whole = Math.floor(pos);
    // Leave each chapter still long enough to read, then ease across to the next.
    const t = Math.max(0, Math.min(1, (pos - whole - 0.12) / 0.76));
    const page = whole + t * t * (3 - 2 * t);
    if (page === lastPage) return;
    lastPage = page;
    const active = Math.round(page);
    track.style.transform = `translate3d(${-page * step}px,0,0)`;
    panels.forEach((panel, i) => {
      const distance = Math.min(1, Math.abs(i - page));
      panel.style.setProperty("--lift", (distance * 90).toFixed(1) + "px");
      if (last === active) return;
      if (i !== active && panel.contains(document.activeElement))
        links[active].focus({ preventScroll: true });
      panel.inert = i !== active;
      if (active === i) links[i].setAttribute("aria-current", "step");
      else links[i].removeAttribute("aria-current");
    });
    last = active;
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function measure() {
    // A browser can follow an incoming link before the gallery has its final height.
    // Keep an aligned fragment in place without pulling a reader back after scrolling.
    const fragment = location.hash.slice(1);
    const target = fragment && document.getElementById(fragment);
    const aligned =
      target &&
      Math.abs(
        target.getBoundingClientRect().top -
          parseFloat(
            getComputedStyle(document.documentElement).scrollPaddingTop,
          ) -
          parseFloat(getComputedStyle(target).scrollMarginTop),
      ) < 6;

    sticky = desktop.matches && !motion.matches;
    root.classList.toggle("is-sticky", sticky);
    // Enlarged text must never be trapped inside the viewport.
    // Offset phones in the incoming panels extend past their boxes during a transition.
    // Only the text and headings determine whether there is room for this layout.
    if (
      sticky &&
      (track.offsetTop + track.offsetHeight > stage.offsetHeight ||
        text.some((copy) => copy.offsetHeight > track.offsetHeight - 32))
    ) {
      sticky = false;
      root.classList.remove("is-sticky");
    }
    last = -1;
    lastPage = -1;
    if (sticky) {
      step = panels[1].offsetLeft - panels[0].offsetLeft;
      height = stage.offsetHeight;
    }
    panels.forEach((panel, i) => {
      const id = "chapter-" + (i + 1);
      if (sticky) {
        panel.removeAttribute("id");
        stops[i].id = id;
      } else {
        stops[i].removeAttribute("id");
        panel.id = id;
        panel.inert = false;
        panel.style.removeProperty("--lift");
        links[i].removeAttribute("aria-current");
      }
    });
    if (!sticky) track.style.removeProperty("transform");
    if (motion.matches) ticker.style.removeProperty("transform");
    if (aligned)
      document
        .getElementById(fragment)
        ?.scrollIntoView({ behavior: "instant" });
    schedule();
  }
  links.forEach((link, i) => {
    link.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const next = {
        ArrowRight: (i + 1) % links.length,
        ArrowLeft: (i + links.length - 1) % links.length,
        Home: 0,
        End: links.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      links[next].click();
      // Moving to a fragment resets focus. Keep the chapter controls keyboard-ready.
      links[next].focus({ preventScroll: true });
    });
  });
  measure();
  window.addEventListener("resize", measure, { passive: true });
  window.addEventListener("scroll", schedule, { passive: true });
  motion.addEventListener("change", measure);
  void document.fonts.ready.then(measure);
}
