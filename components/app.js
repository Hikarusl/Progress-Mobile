import {ProgressCircle} from "./ProgressCircle.js";
import {ProgressController} from "./ProgressController.js";

document.addEventListener('DOMContentLoaded', init)

function init() {
  const wrapperContainer = document.getElementById('app');
  const controller = new ProgressController({
    container: wrapperContainer,
    options:  {
      styles: {
        fontFamily: 'inherit',
        fontSize: 'inherit',
        fontWeight: 'inherit',
      }
    }});
  }