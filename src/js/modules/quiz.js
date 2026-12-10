import JustValidate from 'just-validate';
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
  }

  destroy() {
    this.slider.destroy();
  }

  validate() {
    if ( !this.form ) return;

    const validationRules = new JustValidate( this.ID, validateConfig.justValidate );
    const requiredFields = this.form.querySelectorAll( '[required]' );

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

    validationRules.onSuccess( ( evt ) => {
      sendData( evt, evt.target.action, false, isSendOk, isSendError );
    } );
  }
}
