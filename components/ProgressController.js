import {ProgressCircle} from "./ProgressCircle.js";

export class ProgressController {

  static DATA_ATTRS = {
    CONTAINER: 'data-js-controllers',
    VALUE_INPUT: 'data-js-controllers-value',
    ANIMATE_INPUT: 'data-js-controllers-animate',
    HIDE_INPUT: 'data-js-controllers-hide'
  };

  constructor({container, progressCircle, options}) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('Container must be a valid HTMLElement');
    }

    this.container = container;
    this.namespace = options?.namespace || 'controllers';
    this.wrapperNamespace = options?.wrapperNamespace || 'wrapper';
    this.customStyles = options?.styles || {};

    if (!progressCircle) {
      progressCircle = new ProgressCircle(container)
    }
    this.progress = progressCircle;
    this.instanceId = options?.instanceId || progressCircle.instanceId;

    this._injectStyles();
    this._render();
    this._cacheElements();
    this._syncWithProgress();
    this._bindEvents();
  }

  _injectStyles() {
    const styleId = `${this.namespace}-styles`;
    if (document.getElementById(styleId)) {
      return;
    }

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = ` 
      .${this.wrapperNamespace} {
        --font-family: ${this.customStyles.fontFamily || "'Arial', sans-serif"};
        --font-size: ${this.customStyles.fontSize || '12px'};
        --font-weight: ${this.customStyles.fontWeight || '500'};
      
        width: 100%;
        height: 100%;
        background: var(--color-bg);
        padding: 20px;
      
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 90px;
      
        font-family: var(--font-family), sans-serif ;
        font-size: var(--font-size);
        font-weight: var(--font-weight);
      }
      
      @media (orientation: portrait) {
        .${this.wrapperNamespace} {
          flex-direction: column;
      
        }
      }
      
      @media (orientation: landscape) {
        .${this.wrapperNamespace} {
          flex-direction: row;
        }
      }      
      .${this.namespace} {
        --input-width: ${this.customStyles.buttonWidth || '45px'};
        --input-height: ${this.customStyles.buttonHeight || '30px'};
        --input-button-padding: ${this.customStyles.buttonPadding || '2px'};
        --color-input-border: ${this.customStyles.borderColor || 'black'};
        --color-tumbler-on: ${this.customStyles.tumblerOnColor || 'rgb(0, 93, 255)'};
        --color-tumbler-off: ${this.customStyles.tumblerOffColor || 'rgb(223, 230, 240)'};
        --color-switcher: ${this.customStyles.switcherColor || 'rgb(255, 255, 255)'};
        --focus-border: ${this.customStyles.focusBorder || '0 0 0 3px rgba(74, 144, 226, 0.3)'}
        
        --transition-duration: ${this.customStyles.transition || '0.3s'};
        
      
        display: grid;
        justify-content: center;
        row-gap: 10px;
      }
      
      .${this.namespace}__field {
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
      .${this.namespace}__input[type=number]::-webkit-inner-spin-button,
      .${this.namespace}__input[type=number]::-webkit-outer-spin-button {
        appearance: none;
        margin: 0;
      }
      .${this.namespace}__input[type="checkbox"] {
        appearance: none;
        cursor: pointer;
      }
      
      .${this.namespace}__input {
        width: var(--input-width);
        height: var(--input-height);
        padding: 0;
        margin: 0;
        border-radius: 16px;
      }
      
      .${this.namespace}__input:focus {
        box-shadow: var(--focus-border);
      }
      
      .${this.namespace}__label {
        justify-self: start;
      }
      
      .${this.namespace}__input--value {
        text-align: center;
        border: 1px solid var(--color-input-border);
      }
      
      .${this.namespace}__input--switch {
        background-color: var(--color-tumbler-off);
        position: relative;
        transition: background-color var(--transition-duration) ease;
      }
      
      .${this.namespace}__input--switch::before {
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
      
      .${this.namespace}__input--switch:checked {
        background-color: var(--color-tumbler-on);
      }
      
      .${this.namespace}__input--switch:checked::before {
        left: calc(var(--input-width) - var(--input-height) + var(--input-button-padding));
      }
    `

    document.head.appendChild(style);
  }

  _render() {
    this.container.classList.add(this.wrapperNamespace);
    const state = this.progress.getState();
    const { CONTAINER, VALUE_INPUT, ANIMATE_INPUT, HIDE_INPUT } = ProgressController.DATA_ATTRS;

    const html = `
       <div class="${this.namespace}" ${CONTAINER}="${this.instanceId}">
          <div class="${this.namespace}__field">
            <input
              id="progress-value"
              class="${this.namespace}__input ${this.namespace}__input--value"
              ${VALUE_INPUT}
              type="number"
              inputmode="numeric"
              min="0" max="100"
              value=${state.value}
            />
            <label class="${this.namespace}__label" for="progress-value">Value</label>
          </div>
          <div class="${this.namespace}__field">
            <input 
              class="${this.namespace}__input ${this.namespace}__input--switch" 
              ${ANIMATE_INPUT}
              id="toggle-animate" 
              type="checkbox" 
              role="switch"
              ${state.animated ? 'checked' : ''}
              />
            <label class="${this.namespace}__label" for="toggle-animate">Animate</label>
          </div>
          <div class="${this.namespace}__field">
            <input 
              class="${this.namespace}__input ${this.namespace}__input--switch" 
              ${HIDE_INPUT}
              id="toggle-hide" 
              type="checkbox" 
              role="switch"
              ${state.hidden ? 'checked' : ''}
              />
            <label class="${this.namespace}__label" for="toggle-hide">Hide</label>
          </div>
        </div>
    `;

    this.container.insertAdjacentHTML("beforeend", html);
  }

  _cacheElements() {
    const { CONTAINER, VALUE_INPUT, ANIMATE_INPUT, HIDE_INPUT } = ProgressController.DATA_ATTRS;

    this.element = this.container.querySelector(`[${CONTAINER}="${this.instanceId}"]`);
    this.valueInput = this.element.querySelector(`[${VALUE_INPUT}]`);
    this.animateToggle = this.element.querySelector(`[${ANIMATE_INPUT}]`);
    this.hideToggle = this.element.querySelector(`[${HIDE_INPUT}]`);

    if (!this.element || !this.valueInput || !this.animateToggle || !this.hideToggle) {
      throw new Error('Failed to create component DOM structure');
    }
  }

  _syncWithProgress() {
    const state = this.progress.getState();
    this.valueInput.value = state.value;
    this.animateToggle.checked = state.animated;
    this.hideToggle.checked = state.hidden;
  }

  _bindEvents() {
    this.valueInput.addEventListener('input', this._handleValueInput.bind(this));
    this.valueInput.addEventListener('keydown', this._handleValueKeydown.bind(this));
    this.animateToggle.addEventListener('change', this._handleAnimateToggle.bind(this));
    this.hideToggle.addEventListener('change', this._handleHideToggle.bind(this));
  }

  setValue(value) {
    const validValue = this.progress.validateValue(value);

    this.valueInput.value = validValue;
    this.progress.setValue(validValue);
  }
  _handleValueInput(event) {
    const value = event.target.value;
    if (value === '') return
    this.setValue(value);
  }
  _handleValueKeydown(event) {
    const currentValue = this.progress.getValue();

    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        this.setValue(Math.min(100, currentValue + 1));
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.setValue(Math.max(0, currentValue - 1));
        break;
    }
  }

  _handleAnimateToggle(event) {
    this.animateToggle.checked = event.target.checked;
    this.progress.toggleAnimated()
  }

  _handleHideToggle(event) {
    this.hideToggle.checked = event.target.checked;
    this.progress.toggleVisibility()
  }

  unmount() {
    this.valueInput.removeEventListener('input', this._handleValueInput);
    this.valueInput.removeEventListener('keydown', this._handleValueKeydown);
    this.animateToggle.removeEventListener('change', this._handleAnimateToggle);
    this.hideToggle.removeEventListener('change', this._handleHideToggle);

    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }

    this.element = null;
    this.valueInput = null;
    this.animateToggle = null;
    this.hideToggle = null;
    this.progress = null;
  }
}