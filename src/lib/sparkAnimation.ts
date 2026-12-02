/**
 * Fires a golden spark that flies from a source element to the navbar cart icon.
 * Works by inserting a temporary DOM element and animating it with CSS.
 */
export function fireCartSpark(sourceEl: HTMLElement) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Find the cart button in the navbar by its aria-label
  const cartBtn = document.querySelector<HTMLElement>('[aria-label^="Open cart"]');
  if (!cartBtn) return;

  const src  = sourceEl.getBoundingClientRect();
  const dest = cartBtn.getBoundingClientRect();

  const startX = src.left  + src.width  / 2;
  const startY = src.top   + src.height / 2;
  const endX   = dest.left + dest.width  / 2;
  const endY   = dest.top  + dest.height / 2;

  const tx = endX - startX;
  const ty = endY - startY;

  // Spawn 3 sparks with slight offsets for a burst feel
  for (let i = 0; i < 3; i++) {
    const el = document.createElement("span");
    el.className = "fly-spark";

    const jitter = (Math.random() - 0.5) * 16;
    el.style.cssText = `
      left: ${startX - 5 + jitter}px;
      top:  ${startY - 5}px;
      --tx: ${tx - jitter}px;
      --ty: ${ty}px;
      animation-delay: ${i * 60}ms;
      width: ${10 - i * 2}px;
      height: ${10 - i * 2}px;
    `;

    document.body.appendChild(el);

    // Remove after animation completes
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }

  // Bounce the cart count badge
  const badge = cartBtn.querySelector<HTMLElement>(".cart-badge");
  if (badge) {
    badge.classList.remove("cart-bounce");
    void badge.offsetWidth; // reflow to restart animation
    badge.classList.add("cart-bounce");
    badge.addEventListener("animationend", () => badge.classList.remove("cart-bounce"), { once: true });
  }
}
