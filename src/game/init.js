import listeners from '@/controls/listeners.js';
import render from '@/render/render.js';
import viewport from '@/viewport.js';
import { canvas } from '@/shared.js';
import UpdateCoords from './ui/infoboxes/update-coords';

function teleport() {
  const params = new URLSearchParams(window.location.search);

  for (const param of params) {
    if (param[0] == "x") {
      canvas.x = Number(param[1]);
    } else if (param[0] == "y") {
      canvas.y = Number(param[1]);
    } else if (param[0] == "z") {
      if (param[1] <= 0) {
        canvas.zoom = 1;
        return;
      }
      canvas.zoom = Number(param[1]);
    }
  }
  window.history.replaceState(null, '', window.location.pathname);
  UpdateCoords();
}

export default function init() {
  /*const viewportEl = document.getElementById("viewport");
  const ctx = viewportEl.getContext("2d");*/

  teleport();

  viewport();
  listeners();
  render();

  //Hacker warning
  console.log("%cWARNING:", "color: red; font-size: 40px; font-weight: bold");
  console.log(
    "%cIf someone told you to paste something here, they're probably trying to make you run a malicious script.",
    "font-size: 20px; font-weight: bold",
  );
}
