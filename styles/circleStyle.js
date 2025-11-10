export function getCircleStyles(namespace, customStyles) {
  return     `
      .${namespace} {
        --progress-color: ${customStyles.color || 'rgb(0, 93, 255)'};
        --progress-bg-color: ${customStyles.bgColor || 'rgb(238, 243, 246)'};
        --progress-radius: ${customStyles.radius || '120px'};
        --progress-width: ${customStyles.width || '10px'};
        --progress-animation-speed: ${customStyles.animationSpeed || '1s'};
        --progress-transition: ${customStyles.transition || '0.3s'};
        
        display: inline-flex;
        background-color: inherit;
        justify-content: center;
        align-items: center;
        position: relative;
        width: var(--progress-radius); 
        aspect-ratio: 1;
      }
      .${namespace}--hidden {
        opacity: 0;
        pointer-events: none;
      }

      .${namespace}__ring {
        width: 100%;                        
        height: 100%;
        display: block;
      }

      .${namespace}__ring-background {
        fill: none;
        stroke: var(--progress-bg-color);
        stroke-width: var(--progress-width);
      }
      
      .${namespace}__ring-circle {
        fill: transparent;
        stroke: var(--progress-color);
        stroke-width: var(--progress-width);
        transform: rotate(-90deg);
        transform-origin: 50% 50%;
        transition: stroke-dashoffset var(--progress-transition) ease;
        will-change: stroke-dashoffset;
      }

      .${namespace}--animated .${namespace}__ring-circle {
        animation: ${namespace}-spin var(--progress-animation-speed) linear infinite;
      }


      @keyframes ${namespace}-spin {
        from { transform: rotate(-90deg); }
        to { transform: rotate(270deg); }
      }
    `
}