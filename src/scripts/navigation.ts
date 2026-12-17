const header = document.querySelector<HTMLElement>(".site-header");
const hero = document.querySelector<HTMLElement>(".hero");
if (header && hero) {
  const contrast = () => header.classList.toggle("on-paper", scrollY > 36);
  window.addEventListener("scroll", contrast, { passive: true });
  window.addEventListener("pageshow", contrast);
  header.classList.add("is-persistent");
}
function setupMobileMenu() {
  const menu = document.querySelector<HTMLDetailsElement>(
    "details.mobile-menu",
  );
  const summary = menu?.querySelector("summary");
  if (!menu || !summary) return;
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    // Let keyboard focus move first. Pointer blur must not hide a link before activation.
    requestAnimationFrame(() => {
      if (menu.open && !menu.contains(document.activeElement))
        menu.open = false;
    });
  });
  menu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a[href]")) {
      // Keep the anchor visible through its default navigation action.
      requestAnimationFrame(() => {
        menu.open = false;
      });
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (
      menu.open &&
      event.target instanceof Node &&
      !menu.contains(event.target)
    )
      menu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key !== "Escape" ||
      !menu.open ||
      document.querySelector("dialog[open]")
    )
      return;
    menu.open = false;
    summary.focus({ preventScroll: true });
    event.preventDefault();
  });
  // Follow the CSS visibility instead of duplicating its responsive breakpoint.
  const closeIfHidden = () => {
    if (menu.open && window.getComputedStyle(menu).display === "none")
      menu.open = false;
  };
  window.addEventListener("resize", closeIfHidden, { passive: true });
  closeIfHidden();
}
setupMobileMenu();
export {};
