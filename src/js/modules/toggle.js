const setupToggle = ( btn ) => {
  btn.addEventListener('click', ( evt ) => {
    evt.preventDefault();

    if (!btn.classList.contains('is-on')) {
      btn.classList.add('is-on');
    } else {
      btn.classList.remove('is-on');
    }
  });
};

export const initToggleSwicth = () => {
  document.querySelectorAll('.toggle').forEach( setupToggle );
};
