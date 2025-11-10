export function getControllerTemplate(id, namespace, attributes) {
  const { CONTAINER, VALUE_INPUT, ANIMATE_INPUT, HIDE_INPUT } = attributes;
  return `
       <div class="${namespace}" ${CONTAINER}="${id}">
          <div class="${namespace}__field">
            <input
              id="progress-value"
              class="${namespace}__input ${namespace}__input--value"
              ${VALUE_INPUT}
              type="number"
              inputmode="numeric"
              min="0" max="100"
              value=0
            />
            <label class="${namespace}__label" for="progress-value">Value</label>
          </div>
          <div class="${namespace}__field">
            <input 
              class="${namespace}__input ${namespace}__input--switch" 
              ${ANIMATE_INPUT}
              id="toggle-animate" 
              type="checkbox" 
              role="switch"
              />
            <label class="${namespace}__label" for="toggle-animate">Animate</label>
          </div>
          <div class="${namespace}__field">
            <input 
              class="${namespace}__input ${namespace}__input--switch" 
              ${HIDE_INPUT}
              id="toggle-hide" 
              type="checkbox" 
              role="switch"
              />
            <label class="${namespace}__label" for="toggle-hide">Hide</label>
          </div>
        </div>
    `
}