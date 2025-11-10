import {addStyles} from "../core/AddStyles.js";
import {getControllerTemplate} from "../templates/controllerTemplate.js";
import {getControllerStyles} from "../styles/controllerStyle.js";
import {ProgressState} from "../core/ProgressState.js";

export class ProgressController {

  static DATA_ATTRS = {
    CONTAINER: 'data-js-controllers',
    VALUE_INPUT: 'data-js-controllers-value',
    ANIMATE_INPUT: 'data-js-controllers-animate',
    HIDE_INPUT: 'data-js-controllers-hide'
  };

  constructor({state, options}) {
    if (!(state instanceof ProgressState)) {
      throw new Error('Need a state object from ProgressState');
    }

    this.container = null;
    this.namespace = options?.namespace || 'controllers';
    this.instanceId = options?.instanceId || `${this.namespace}-${Date.now()}`;
    this.customStyles = options?.styles || {};

    this._state = state;
    this._injectStyles();
  }

  _injectStyles() {
    addStyles(
      `${this.namespace}-styles-${this.instanceId}`,
      getControllerStyles(this.namespace, this.customStyles)
    )
  }

  render() {
    this.container = document.createElement('div');
    const html = getControllerTemplate(this.instanceId ,this.namespace, ProgressController.DATA_ATTRS);
    this.container.innerHTML = html;

    this._cacheElements();
    this.update();
    this._bindEvents();

    return this.container;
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

  update(state = this._state) {
    this.valueInput.value = state.getValue();
    this.animateToggle.checked = state.getAnimated();
    this.hideToggle.checked = state.getHidden();
  }

  _bindEvents() {
    this.valueInput.addEventListener('input', this._handleValueInput.bind(this));
    this.valueInput.addEventListener('keydown', this._handleValueKeydown.bind(this));
    this.animateToggle.addEventListener('change', this._handleAnimateToggle.bind(this));
    this.hideToggle.addEventListener('change', this._handleHideToggle.bind(this));
  }

  _handleValueInput(event) {
    const value = event.target.value;
    if (value === '') return
    this.onValueChange?.(value);
  }

  _handleValueKeydown(event) {
    const currentValue = this._state.getValue();

    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        this.onValueChange?.(Math.min(100, currentValue + 1));
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.onValueChange?.(Math.max(0, currentValue - 1));
        break;
    }
  }

  _handleAnimateToggle(event) {
    this.onAnimatedChange?.(event.target.checked);
  }

  _handleHideToggle(event) {
    this.onHiddenChange?.(event.target.checked);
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
  }

  getInfo() {
    return {
      namespace: this.namespace,
      instanceId: this.instanceId,
      state: this._state.getState(),
      element: this.element,
    };
  }
}