// NusaData router: hash routes render one view at a time into #app, and the
// header nav highlights the page you are on. No network, no framework.
import { aboutView, economyView, labourView, navHtml, overviewView, peopleView, provincesView } from './views.js';

const ROUTES = {
  '/': overviewView,
  '/economy': economyView,
  '/people': peopleView,
  '/provinces': provincesView,
  '/labour': labourView,
  '/about': aboutView,
};

const app = document.getElementById('app');
const nav = document.getElementById('nav');

function currentPath() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  return ROUTES[path] ? path : '/';
}

function render() {
  const path = currentPath();
  const view = ROUTES[path]();
  nav.innerHTML = navHtml('#' + path);
  app.innerHTML = view.html;
  view.mount(app);
  document.title = `NusaData — Indonesia in Numbers${path === '/' ? '' : ' · ' + path.slice(1)}`;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
