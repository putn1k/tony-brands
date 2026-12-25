import './modules/libsCss.js';
import 'focus-visible';
import {
  initSiteSettings
} from './modules/settings.js';
import { initMobileMenu } from './modules/mobile-menu.js';
import { initSideMenu } from './modules/side-menu.js';
import {
  initSliders
} from './modules/slider.js';
import {
  validateForms
} from './modules/validate.js';
import { initStories } from './modules/stories.js';
import { initModals } from './modules/modal.js';
import { createYandexMap } from './modules/ymap.js';

document.addEventListener( 'DOMContentLoaded', () => {
  initSiteSettings();
  initMobileMenu();
  initSideMenu();

  window.addEventListener( 'load', () => {
    validateForms();
    initModals();
    initSliders();
    initStories();
    createYandexMap();
  } );
} );
