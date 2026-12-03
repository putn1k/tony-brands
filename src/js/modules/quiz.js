import { initSlider } from "./slider.js";


export default class Quiz {
  slider = null;

  constructor ( selector ) {
    this.selector = selector;
  }

  init() {
    this.slider = initSlider(this.selector, {
      allowTouchMove: false,
      effect: 'fade',
      speed: 100,
      autoHeight: true,
      fadeEffect: {
            crossFade: true,
          },
      navigation: {
        prevEl: '[data-to-slide="prev"]',
        nextEl: '[data-to-slide="next"]',
      },
      pagination: {
        el: '[data-quiz-pagination]',
        type: 'bullets',
        clickable: false,
        bulletElement: 'span',
        renderBullet(index, className) {
          return `<span class="${className}">${index + 1}</span>`;
        },
      },
    });

  }

  destroy() {
    this.slider.destroy();
  }
}
