export function addStyles(namespace, styles) {
  const styleId = namespace;
  if (document.getElementById(styleId)) {
    return;
  }
  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = styles
  document.head.appendChild(style);
}