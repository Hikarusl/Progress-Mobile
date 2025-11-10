import {ProgressState} from "../core/ProgressState.js";
import {ProgressCircle} from "./ProgressCircle.js";
import {ProgressController} from "./ProgressController.js";
import {addStyles} from "../core/AddStyles.js";
import {getWrapperStyles} from "../styles/wrapperStyle.js";

export class ProgressWrapper {
  constructor(container, options = {}) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('Container must be a valid HTMLElement');
    }

    this.container = container;
    this.namespace = options?.namespace || 'progress-wrapper';
    this.instanceId = options?.instanceId || `progress-${Date.now()}`;
    this.customStyles = options?.styles || {};

    this.state = new ProgressState(options.state);
    this.circle = new ProgressCircle({
      state: this.state,
      options: options?.circleOptions });
    this.controller = new ProgressController({
      state: this.state,
      options: options?.controllerOptions});

    this._injectStyles();
    this._render();
    this._bindControllerEvents()
    this._subscribeStateChanges();
  }

  _injectStyles() {
    addStyles(
      `${this.namespace}-styles-${this.instanceId}`,
      getWrapperStyles(this.namespace, this.customStyles),
    );
  }

  _render() {
    this.container.classList.add(this.namespace);
    this.container.appendChild(this.circle.render());
    this.container.appendChild(this.controller.render());
  }

  _subscribeStateChanges() {
    this.state.subscribe((state) => {
      this.circle.update(state);
    });

    this.state.subscribe((state) => {
      this.controller.update(state);
    });
  }

  _bindControllerEvents() {
    this.controller.onValueChange = (value) => {
      this.state.setValue(value);
    };
    this.controller.onAnimatedChange = (value) => {
      this.state.setAnimated(value);
    };
    this.controller.onHiddenChange = (value) => {
      this.state.setHidden(value);
    };
  }

  unmount() {
    this.circle.unmount();
    this.controller.unmount();

    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }

    this.container = null;
  }

  getCircle() { return this.circle; }
  getController() { return this.controller; }
  getState() { return this.state; }
  getInfo() {
    return {
      namespace: this.namespace,
      instanceId: this.instanceId,
      state: this.state.getState(),
      element: this.element,
    };
  }
}