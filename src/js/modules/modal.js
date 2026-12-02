import HystModal from 'hystmodal';
import {
  modalConfig
} from './configs.js';
import { lenisScroll } from "./settings.js";
import { startScroll, stopScroll } from "./utils.js";
import Quiz from './quiz.js';

const briefQuiz = new Quiz('#brief-quiz');

const initModal = ( name, handler = 'data-hystmodal', options = {} ) => {
  if ( !name ) return;

  const config = Object.assign( {}, modalConfig, {
    config: {
      linkAttributeName: handler
    }
  }, options );

  const modal = new HystModal( config );

  modal.config.linkAttributeName = handler;

  if ( window.hystmodal !== undefined ) {
    window.hystmodal[ name ] = modal;
  } else {
    window.hystmodal = {};
    window.hystmodal[ name ] = modal;
  }

  return modal;
};

const beforeOpenCallback = ( modal ) => {
  document.documentElement.classList.add('is-show-modal');
  stopScroll( lenisScroll );
  switch ( modal.openedWindow.id ) {
    case ('brief-modal'):
      briefQuiz.init();
      break;
    default:
      return;
  }
};
const afterCloseCallback = ( modal ) => {
  document.documentElement.classList.remove('is-show-modal');
  startScroll( lenisScroll );
  switch ( modal.openedWindow.id ) {
    case ('brief-modal'):
      briefQuiz.destroy();
      break;
    default:
      return;
  }
};
const initModals = () => {
  initModal( 'siteModal', 'data-hystmodal', {
    beforeOpen: beforeOpenCallback,
    afterClose: afterCloseCallback,
  } ).open('#brief-modal');
};

export {
  initModals,
};
