/**
 * Fires a vivid golden spark burst from the Add-to-Cart button to the navbar cart icon.
 */
export function fireCartSpark(sourceEl: HTMLElement) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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

  // ── 1. Radial burst: 8 sparks shooting outward from click point ──────────
  const burstCount = 8;
  for (let i = 0; i < burstCount; i++) {
    const angle = (i / burstCount) * 360;
    const dist  = 32 + Math.random() * 24; // 32–56 px outward
    const bx    = Math.cos((angle * Math.PI) / 180) * dist;
    const by    = Math.sin((angle * Math.PI) / 180) * dist;
    const size  = 8 + Math.random() * 7; // 8–15 px

    const el = document.createElement("span");
    el.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      width: ${size}px;
      height: ${size}px;
      border-radius: 999px;
      left: ${startX - size / 2}px;
      top:  ${startY - size / 2}px;
      background: radial-gradient(circle, #fff7d6 0%, #f0c040 40%, #c18a43 100%);
      box-shadow: 0 0 ${size * 2}px ${size}px rgba(240,192,64,0.7);
      --bx: ${bx}px;
      --by: ${by}px;
      animation: burst-spark 0.5s cubic-bezier(0.2, 0.8, 0.4, 1) forwards;
      animation-delay: ${i * 18}ms;
      opacity: 0;
    `;
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }

  // ── 2. Main trail: 5 large sparks flying to the cart ─────────────────────
  const trailCount = 5;
  for (let i = 0; i < trailCount; i++) {
    const jitter = (Math.random() - 0.5) * 20;
    const size   = 16 - i * 2; // 16, 14, 12, 10, 8 px
    const el     = document.createElement("span");

    el.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      width: ${size}px;
      height: ${size}px;
      border-radius: 999px;
      left: ${startX - size / 2 + jitter}px;
      top:  ${startY - size / 2}px;
      background: radial-gradient(circle, #fff9e6 0%, #f0c040 50%, #c18a43 100%);
      box-shadow: 0 0 ${size * 2}px ${size}px rgba(240,192,64,0.65),
                  0 0 ${size * 4}px ${size * 2}px rgba(193,138,67,0.35);
      --tx: ${tx - jitter}px;
      --ty: ${ty}px;
      animation: fly-spark 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
      animation-delay: ${80 + i * 55}ms;
      opacity: 0;
    `;
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }

  // ── 3. Button flash: brief golden glow on the clicked button ─────────────
  const originalBoxShadow = sourceEl.style.boxShadow;
  const originalTransition = sourceEl.style.transition;
  sourceEl.style.transition = "box-shadow 0.1s ease";
  sourceEl.style.boxShadow  = "0 0 0 4px rgba(240,192,64,0.6), 0 0 20px 8px rgba(193,138,67,0.5)";
  setTimeout(() => {
    sourceEl.style.boxShadow  = originalBoxShadow;
    sourceEl.style.transition = originalTransition;
  }, 320);

  // ── 4. Cart badge bounce ──────────────────────────────────────────────────
  setTimeout(() => {
    const badge = cartBtn.querySelector<HTMLElement>(".cart-badge");
    if (badge) {
      badge.classList.remove("cart-bounce");
      void badge.offsetWidth;
      badge.classList.add("cart-bounce");
      badge.addEventListener("animationend", () => badge.classList.remove("cart-bounce"), { once: true });
    }
  }, 600);
}
