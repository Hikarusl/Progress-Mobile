export function getCircleTemplate(id, namespace, attributes) {
  const {CONTAINER, CIRCLE} = attributes;
  return `
      <div 
        class="${namespace}" 
        ${CONTAINER}="${id}"
        role="progressbar" 
        aria-valuenow="" 
        aria-valuemin="0" 
        aria-valuemax="100"
        aria-label="Progress indicator">
        <svg 
          class="${namespace}__ring" 
          viewBox="0 0 100 100" 
          aria-hidden="true"
          >
          <circle 
            class="${namespace}__ring-background" 
            cx="50" 
            cy="50" 
            r="45" 
          />
          <circle 
            class="${namespace}__ring-circle" 
            ${CIRCLE}
            cx="50" 
            cy="50" 
            r="45"
          />
        </svg>
      </div>
    `;
}