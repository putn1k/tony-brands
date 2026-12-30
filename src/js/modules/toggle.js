import { handleNewItems } from "./new-items-handler.js";

const setupToggle = ( btn ) => {
  btn.addEventListener('click', ( evt ) => {
    evt.preventDefault();

    if (!evt.currentTarget.classList.contains('is-on')) {
      evt.currentTarget.classList.add('is-on');
    } else {
      evt.currentTarget.classList.remove('is-on');
    }

    handleNewItems( evt.currentTarget );
  });
};

export const initToggleSwicth = () => {
  document.querySelectorAll('.toggle').forEach( setupToggle );
};
