export function getControllerStyles(namespace, customStyles) {
  return `     
      .${namespace} {
        --input-width: ${customStyles.buttonWidth || '45px'};
        --input-height: ${customStyles.buttonHeight || '30px'};
        --input-button-padding: ${customStyles.buttonPadding || '2px'};
        --color-input-border: ${customStyles.borderColor || 'black'};
        --color-tumbler-on: ${customStyles.tumblerOnColor || 'rgb(0, 93, 255)'};
        --color-tumbler-off: ${customStyles.tumblerOffColor || 'rgb(223, 230, 240)'};
        --color-switcher: ${customStyles.switcherColor || 'rgb(255, 255, 255)'};
        --focus-border: ${customStyles.focusBorder || '0 0 0 3px rgba(74, 144, 226, 0.3)'};
        
        --transition-duration: ${customStyles.transition || '0.3s'};
        
      
        display: grid;
        justify-content: center;
        row-gap: 10px;
      }
      
      .${namespace}__field {
        display: grid;
        grid-template-columns: var(--input-width) auto;
        gap: 20px;
        align-items: center;
      }
      
      *::before,
      *::after {
        box-sizing: border-box;
      }
      input,
      label {
        font: inherit;
        color: inherit;
        background: none;
        border: none;
        outline: none;
      }
      .${namespace}__input[type=number]::-webkit-inner-spin-button,
      .${namespace}__input[type=number]::-webkit-outer-spin-button {
        appearance: none;
        margin: 0;
      }
      .${namespace}__input[type="checkbox"] {
        appearance: none;
        cursor: pointer;
      }
      
      .${namespace}__input {
        width: var(--input-width);
        height: var(--input-height);
        padding: 0;
        margin: 0;
        border-radius: 16px;
      }
      
      .${namespace}__input:focus {
        box-shadow: var(--focus-border);
      }
      
      .${namespace}__label {
        justify-self: start;
      }
      
      .${namespace}__input--value {
        text-align: center;
        border: 1px solid var(--color-input-border);
      }
      
      .${namespace}__input--switch {
        background-color: var(--color-tumbler-off);
        position: relative;
        transition: background-color var(--transition-duration) ease;
      }
      
      .${namespace}__input--switch::before {
        position: absolute;
        content: "";
        top: var(--input-button-padding);
        left: var(--input-button-padding);
        width: calc(var(--input-height) - (2 * var(--input-button-padding)));
        aspect-ratio: 1;
        border-radius: 50%;
        background-color: var(--color-switcher);
        transition: left var(--transition-duration) ease;
      }
      
      .${namespace}__input--switch:checked {
        background-color: var(--color-tumbler-on);
      }
      
      .${namespace}__input--switch:checked::before {
        left: calc(var(--input-width) - var(--input-height) + var(--input-button-padding));
      }
    `
}