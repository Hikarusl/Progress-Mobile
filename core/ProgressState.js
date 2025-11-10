const InitialState = {
  value: 30,
  animated: false,
  hidden: false,
}

export class ProgressState {
  constructor({value, animated, hidden} = InitialState ) {
    this._value = value;
    this._animated = animated;
    this._hidden = hidden;
    this._subscribers = new Set();
  }
  _validateValue(value) {
    const num = Number(value);
    if (isNaN(num)) return 0;
    return Math.max(0, Math.min(100, num));
  }
  
  setState(newState) {
    this._value = this._validateValue(newState.value);
    this._animated = newState.animated;
    this._hidden = newState.hidden;
    this._notify();
  }
  getState() {
    return {
      value: this._value,
      animated: this._animated,
      hidden: this._hidden,
    }
  }
  
  setValue(value) {
    this._value = this._validateValue(value);
    this._notify();
  }
  getValue() {
    return this._value;
  }

  setAnimated(value) {
    this._animated = Boolean(value);
    this._notify();
  }
  getAnimated() {
    return this._animated;
  }

  setHidden(value) {
    this._hidden = Boolean(value);
    this._notify();
  }
  getHidden() {
    return this._hidden;
  }

  subscribe(fn) {
    this._subscribers.add(fn);
  }

  clear() {
    this._subscribers.clear();
  }

  _notify() {
    this._subscribers.forEach(fn => fn(this));
  }
}