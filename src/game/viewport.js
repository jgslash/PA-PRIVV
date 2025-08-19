import { vp } from '@/shared.js';

export default function viewport() {
  const viewport = document.getElementById("viewport");
  const ctx = viewport.getContext("2d");

  function setViewportSize() {
    viewport.width = window.innerWidth;
    viewport.height = window.innerHeight;
  }

  setViewportSize();

  vp.width = viewport.width;
  vp.height = viewport.height;

  window.addEventListener("resize", () => {
    setViewportSize();
    vp.width = viewport.width;
    vp.height = viewport.height;
    ctx.imageSmoothingEnabled = false;
  });
}