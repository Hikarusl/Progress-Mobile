export function getWrapperStyles(namespace, customStyles) {
  return  `
      .${namespace} {
        --font-family: ${customStyles.fontFamily || "'Arial', sans-serif"};
        --font-size: ${customStyles.fontSize || '12px'};
        --font-weight: ${customStyles.fontWeight || '500'};
        --wrapper-gap: ${customStyles.wrapperGap || '90px'};
        --color-bg: ${customStyles.bg ||  'inherit'};
      
        width: 100%;
        height: 100%;
        background: var(--color-bg);
        padding: 20px;
      
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--wrapper-gap);
      
        font-family: var(--font-family), sans-serif ;
        font-size: var(--font-size);
        font-weight: var(--font-weight);
      }

      @media (orientation: portrait) {
        .${namespace} { flex-direction: column; }
      }

      @media (orientation: landscape) {
        .${namespace} { flex-direction: row; }
      }
    `
}