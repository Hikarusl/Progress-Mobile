import {ProgressCircle} from "./ProgressCircle.js";
import {ProgressController} from "./ProgressController.js";

document.addEventListener('DOMContentLoaded', init)

function init() {
  const wrapperContainer = document.getElementById('app');
  const controller = new ProgressController(wrapperContainer);
  }