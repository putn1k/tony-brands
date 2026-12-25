import gsap from 'gsap';
import { lenisScroll } from "./settings.js";
import { startScroll, stopScroll, isEscKey } from "./utils.js";

const menuOpenEl = document.querySelector('#burger-menu-btn');
const menuCloseEl = document.querySelector('#close-menu-btn');
const menuEl = document.querySelector('.burger-menu');
const menuWindowEl = document.querySelector('.burger-menu__window');

const onBurgerClick = () => {
  menuOpenEl.disabled = true;
  document.documentElement.classList.add('is-show-modal');
  stopScroll( lenisScroll );

  menuEl.classList.remove( 'is-standby-default' );
  gsap.fromTo( menuEl, {
      backgroundColor: 'rgba(0, 0, 0, 0)',
    }, {
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      duration: 0.4,
    }
  );
  gsap.fromTo( menuWindowEl, {
      xPercent: -100
    }, {
      xPercent: 0,
      duration: 0.4,
    }
  );
};

const onCloseClick = () => {
  gsap.fromTo( menuEl, {
    backgroundColor: 'rgba(0, 0, 0, 0.6)'
  }, {
      backgroundColor: 'rgba(0, 0, 0, 0)',
      duration: 0.25,
    }
  );
  gsap.fromTo( menuWindowEl, {
    xPercent: 0
  }, {
    xPercent: -100,
    duration: 0.25,
    onComplete: onCloseComplete
  } );
};

const onCloseComplete = () => {
  document.documentElement.classList.remove('is-show-modal');
  startScroll( lenisScroll );
  menuEl.classList.add( 'is-standby-default' );
  menuOpenEl.disabled = false;
};

const onMenuClick = ( evt ) => {
  if ( !evt.target.closest('.burger-menu') ) return;
  if ( evt.target.closest('.burger-menu__window') ) return;

  if ( evt.target.closest('[data-hystmodal]') ) {
    menuEl.classList.add( 'is-standby-default' );
    menuOpenEl.disabled = false;
    menuEl.style = '';
    menuWindowEl.style = '';
    return;
  };

  onCloseClick();
};

const initMobileMenu = () => {
  if (!menuOpenEl || !menuCloseEl || !menuEl) return;

  menuOpenEl.addEventListener('click', onBurgerClick);
  menuCloseEl.addEventListener('click', onCloseClick);
  menuEl.addEventListener('click', onMenuClick);

  document.addEventListener( 'keydown', ( evt ) => {
    if ( isEscKey( evt ) && document.documentElement.classList.contains( 'is-show-modal' ) ) {
      onCloseClick();
    }
  } );
};

export {
  initMobileMenu,
};
