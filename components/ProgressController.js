export class ProgressController {
  constructor(container, progressCircle, options) {
    this._container = container;
    this.namespace = options.namespace || 'controllers';

    this._state = progressCircle.getState();
  }


}