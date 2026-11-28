import "./style.css";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from './components/About'
import { Community } from './components/Community'
import { Projects } from './components/Projects'

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    ${Navbar()}

    <main>
      ${Hero()}
      ${About()}
      ${Community()}
      ${Projects()}
    </main>
  `;
}
