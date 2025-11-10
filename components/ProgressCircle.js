export class ProgressCircle {
  static DATA_ATTRS = {
    CONTAINER: 'data-js-progress',
    CIRCLE: 'data-js-progress-circle',
  };

  constructor(container, options) {
    this.container = container;
    this.namespace = options?.namespace || 'progress';
    this.instanceId = options?.instanceId || `${this.namespace}-${Date.now()}`

    this._state = {
      value: this.validateValue(options?.value),
      animated: options?.animated ?? false,
      hidden: options?.hidden ?? false
    }

    this.customStyles = options?.styles || {};
    this.radius = 45 ; // from viewBox
    this.circumference = 2 * Math.PI * this.radius;

    this._injectStyles();
    this._render();
    this._cacheElements();
    this._initCircle();
    this._applyState();


  }
  validateValue(value) {
    const num = Number(value);
    if (isNaN(num)) return 0;
    return Math.max(0, Math.min(100, num));
  }


  _injectStyles() {
    const styleId = `${this.namespace}-styles`;
    if (document.getElementById(styleId)) {
      return;
    }

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .${this.namespace} {
        --progress-color: ${this.customStyles.color || 'rgb(0, 93, 255)'};
        --progress-bg-color: ${this.customStyles.bgColor || 'rgb(238, 243, 246)'};
        --progress-radius: ${this.customStyles.radius || '120px'};
        --progress-width: ${this.customStyles.width || '10px'};
        --progress-animation-speed: ${this.customStyles.animationSpeed || '1s'};
        --progress-transition: ${this.customStyles.transition || '0.3s'};
        
        display: inline-flex;
        background-color: inherit;
        justify-content: center;
        align-items: center;
        position: relative;
        width: var(--progress-radius); 
        aspect-ratio: 1;
      }
      .${this.namespace}--hidden {
        opacity: 0;
        pointer-events: none;
      }

      .${this.namespace}__ring {
        width: 100%;                        
        height: 100%;
        display: block;
      }

      .${this.namespace}__ring-background {
        fill: none;
        stroke: var(--progress-bg-color);
        stroke-width: var(--progress-width);
      }
      
      .${this.namespace}__ring-circle {
        fill: transparent;
        stroke: var(--progress-color);
        stroke-width: var(--progress-width);
        transform: rotate(-90deg);
        transform-origin: 50% 50%;
        transition: stroke-dashoffset var(--progress-transition) ease;
        will-change: stroke-dashoffset;
      }

      .${this.namespace}--animated .${this.namespace}__ring-circle {
        animation: ${this.namespace}-spin var(--progress-animation-speed) linear infinite;
      }


      @keyframes ${this.namespace}-spin {
        from { transform: rotate(-90deg); }
        to { transform: rotate(270deg); }
      }
    `;

    document.head.appendChild(style);
  }

  _render() {
    const {CONTAINER, CIRCLE} = ProgressCircle.DATA_ATTRS;
    const html = `
      <div 
        class="${this.namespace}" 
        ${CONTAINER}="${this.instanceId}"
        role="progressbar" 
        aria-valuenow="${this._state.value}" 
        aria-valuemin="0" 
        aria-valuemax="100"
        aria-label="Progress indicator">
        <svg 
          class="${this.namespace}__ring" 
          viewBox="0 0 100 100" 
          aria-hidden="true"
          >
          <circle 
            class="${this.namespace}__ring-background" 
            cx="50" 
            cy="50" 
            r="${this.radius}" 
          />
          <circle 
            class="${this.namespace}__ring-circle" 
            ${CIRCLE}
            cx="50" 
            cy="50" 
            r="${this.radius}"
          />
        </svg>
      </div>
    `;

    this.container.insertAdjacentHTML("afterbegin", html);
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

  _applyState() {
    this._updateProgress();
    this._updateAnimation();
    this._updateVisibility();
  }

  _updateProgress() {
    const offset = this.circumference *  (1 - this._state.value / 100);
    this.circle.style.strokeDashoffset = offset;
    this.element.setAttribute('aria-valuenow', this._state.value);
  }

  _updateAnimation() {
    if (this._state.animated) {
      this.element.classList.add(`${this.namespace}--animated`);
    } else {
      this.element.classList.remove(`${this.namespace}--animated`);
    }
  }

  _updateVisibility() {
    if (this._state.hidden) {
      this.element.classList.add(`${this.namespace}--hidden`);
      this.element.setAttribute('aria-hidden', 'true');
    } else {
      this.element.classList.remove(`${this.namespace}--hidden`);
      this.element.setAttribute('aria-hidden', 'false');
    }
  }

  setValue(value) {
    this._state.value = this.validateValue(value);
    this._updateProgress();
    return this;
  }

  getValue() {
    return this._state.value;
  }

  setAnimated(animated) {
    this._state.animated = Boolean(animated);
    this._updateAnimation();
    return this;
  }

  getAnimated() {
    return this._state.animated;
  }

  toggleAnimated() {
    return this.setAnimated(!this._state.animated);
  }

  hide() {
    this._state.hidden = true;
    this._updateVisibility();
    return this;
  }

  show() {
    this._state.hidden = false;
    this._updateVisibility();
    return this;
  }

  setHide(hide) {
    this._state.hidden = Boolean(hide);
    this._updateVisibility();
    return this;
  }

  getHide() {
    return this._state.hidden;
  }

  toggleVisibility() {
    return this._state.hidden ? this.show() : this.hide();
  }

  getState() {
    return this._state;
  }
}


