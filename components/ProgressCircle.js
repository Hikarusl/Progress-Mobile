import {addStyles} from "../core/AddStyles.js";
import {getCircleTemplate} from "../templates/circleTemplate.js";
import {getCircleStyles} from "../styles/circleStyle.js";
import {ProgressState} from "../core/ProgressState.js";

export class ProgressCircle {
  static DATA_ATTRS = {
    CONTAINER: 'data-js-progress',
    CIRCLE: 'data-js-progress-circle',
  };

  constructor({state, options}) {
     if (!(state instanceof ProgressState)) {
       throw new Error('Need a state object from ProgressState');
     }

    this.container = null;
    this.namespace = options?.namespace || 'progress';
    this.instanceId = options?.instanceId || `${this.namespace}-${Date.now()}`;
    this.customStyles = options?.styles || {};

    this._state = state

    this.radius = 45 ; // from viewBox
    this.circumference = 2 * Math.PI * this.radius;

    this._injectStyles();
  }

  _injectStyles() {
    addStyles(
      `${this.namespace}-styles-${this.instanceId}`,
      getCircleStyles(this.namespace, this.customStyles)
  )
  }

  render() {
    this.container = document.createElement('div');

    const html = getCircleTemplate(this.instanceId ,this.namespace, ProgressCircle.DATA_ATTRS);
    this.container.innerHTML = html;

    this._cacheElements();
    this._initCircle();
    this.update();

    return this.container;
  }

  _cacheElements() {
    const {CONTAINER, CIRCLE} = ProgressCircle.DATA_ATTRS;

    this.element = this.container.querySelector(`[${CONTAINER}="${this.instanceId}"]`);
    this.circle = this.element.querySelector(`[${CIRCLE}]`);

    if (!this.element || !this.circle) {
      throw new Error('Failed to create component DOM structure');
    }
  }

  _initCircle() {
    //длина окружности
    this.circle.style.strokeDasharray = `${this.circumference}`;
    //базовая настройка, логика в _updateProgress()
    this.circle.style.strokeDashoffset = `${this.circumference}`;
  }

  update(state = this._state) {
    // Добавить проверочку
    this._updateProgress(state.getValue());
    this._updateAnimation(state.getAnimated());
    this._updateVisibility(state.getHidden());
  }

  _updateProgress(value) {
    // if (this._state.value === value) return
    const offset = this.circumference *  (1 - value / 100);
    this.circle.style.strokeDashoffset = offset;
    this.element.setAttribute('aria-valuenow', value);
  }

  _updateAnimation(animated) {
    if (animated) {
      this.element.classList.add(`${this.namespace}--animated`);
    } else {
      this.element.classList.remove(`${this.namespace}--animated`);
    }
  }

  _updateVisibility(hidden) {
    if (hidden) {
      this.element.classList.add(`${this.namespace}--hidden`);
      this.element.setAttribute('aria-hidden', 'true');
    } else {
      this.element.classList.remove(`${this.namespace}--hidden`);
      this.element.setAttribute('aria-hidden', 'false');
    }
  }

  unmount() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }

    this.element = null;
    this.circle = null;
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


