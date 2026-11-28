import { initNavbar } from "./components/navbar.js";
import { mountAmbientBackground } from "./components/ambientBackground.js";
import { renderFooter } from "./components/footer.js";
import { initReveal } from "./utils/animations.js";
document.addEventListener("DOMContentLoaded",()=>{initNavbar();mountAmbientBackground();renderFooter();initReveal();});
