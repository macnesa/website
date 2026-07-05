"use client";

export default class GradientBg {
  constructor({ rendererEl, background } = {}) {
    this.rendererEl = rendererEl;
    this.background = background;
    this.frame = null;
    this.node = null;

    if (!rendererEl) return;

    const color1 = background?.color1 || [0.09, 0.09, 0.12];
    const color2 = background?.color2 || [0.5, 0.22, 0.18];
    const color3 = background?.color3 || [0, 0, 0];

    this.node = document.createElement("div");
    this.node.style.position = "absolute";
    this.node.style.inset = "0";
    this.node.style.pointerEvents = "none";
    this.node.style.background = `
      radial-gradient(circle at 48% 44%, rgba(${toRgb(color2)}, 0.82), transparent 34%),
      radial-gradient(circle at 62% 58%, rgba(${toRgb(color1)}, 0.72), transparent 44%),
      linear-gradient(135deg, rgba(${toRgb(color3)}, 1), rgba(8, 8, 10, 1))
    `;
    this.node.style.filter = "saturate(1.08)";
    this.node.style.transform = "translateZ(0)";

    rendererEl.style.position = rendererEl.style.position || "relative";
    rendererEl.appendChild(this.node);
  }

  destroy() {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
      this.frame = null;
    }

    this.node?.remove();
    this.node = null;
  }
}

function toRgb(color) {
  return color
    .slice(0, 3)
    .map((channel) => Math.round(channel * 255))
    .join(", ");
}
