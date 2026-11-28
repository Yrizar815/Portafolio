export function mountAmbientBackground() {
  if (document.querySelector(".ambient")) return;
  const layer = document.createElement("div"); layer.className = "ambient"; layer.setAttribute("aria-hidden", "true");
  const orb = document.createElement("span"); orb.className = "orb"; layer.append(orb);
  document.querySelector(".site-shell")?.prepend(layer);
}
