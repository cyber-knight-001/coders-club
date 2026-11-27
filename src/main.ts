import "./style.css";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    ${Navbar()}

    <main>
      ${Hero()}
    </main>
  `;
}
