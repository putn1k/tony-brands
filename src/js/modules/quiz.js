import JustValidate from 'just-validate';
import JustPhoneMask from 'just-phone-mask';
import { initSlider } from "./slider.js";
import { sliderConfig, validateConfig } from './configs.js';
import { getRule, sendData, isSendOk, isSendError } from './validate.js';

export default class Quiz {
  slider = null;
  form = null;

  constructor ( id  ) {
    if ( !id ) return;

    this.ID = id;
    this.form = document.querySelector( this.ID );
    this.validate();
  }

  init() {
    this.slider = initSlider( this.ID, sliderConfig.quiz );
    this.slider.slides.map( (slide, i) => {
      slide.dataset.quizStep = i;
    });
  }



  destroy() {
    this.slider.destroy();
  }

  validate() {
    if ( !this.form ) return;

    const validationRules = new JustValidate( this.ID, validateConfig.justValidate );
    const requiredFields = this.form.querySelectorAll( '[required]' );

    new JustPhoneMask( validateConfig.mask );

    requiredFields.forEach( ( input ) => {
      switch ( input.dataset.validate ) {
        case 'email':
          validationRules.addField( `${this.ID} [data-validate="email"]`, [
            getRule('required', validateConfig.messages.required ),
            getRule('email', validateConfig.messages.email, null ),
          ] );
          break;
        case 'phone':
          const mask = this.form.querySelector( '[data-validate="phone"]' ).dataset.mask;
          const lengthNumber = mask.length;
          validationRules.addField( `${this.ID} [data-validate="phone"]`, [
            getRule('required', validateConfig.messages.required ),
            getRule('minLength', validateConfig.messages.phone( mask ), lengthNumber),
          ] );
          break;
        case 'message':
          validationRules.addField( `${this.ID} [data-validate="message"]`, [
            getRule('required', validateConfig.messages.required ),
            getRule('minLength', validateConfig.messages.minLength, validateConfig.minLength ),
            getRule('maxLength', validateConfig.messages.maxLength( validateConfig.maxLength ), validateConfig.maxLength ),
          ] );
          break;
        case 'confirm':
          validationRules.addField( `${this.ID} [data-validate="confirm"]`, [
            getRule('required', validateConfig.messages.confirm ),
          ] );
          break;
        default:
          validationRules.addField( `${this.ID} [data-validate="${input.dataset.validate}"]`, [
            getRule('required', validateConfig.messages.required ),
          ] );
          break;
      }
    } );

    validationRules.onFail( this.onFaliValidate );
    validationRules.onSuccess( this.onSuccessValidate );
  }

  onSuccessValidate = ( evt ) => {
    sendData( evt, window.ajaxHandler, false, isSendOk, isSendError );
  }

  onFaliValidate = () => {
    if ( !this.form || !this.slider ) return;

    const firstInvalidElement = this.form.querySelector( '.is-invalid' );

    if ( firstInvalidElement ) {
      this.slider.slideTo( Quiz.getSlideIndexByEl( firstInvalidElement ) );
      firstInvalidElement.focus();
    }
  }

  static getSlideIndexByEl = ( el ) => {
    const idx = el
      .closest( '.swiper-slide' )
      .dataset.quizStep;
    return parseInt( idx, 10 );
  };
}
