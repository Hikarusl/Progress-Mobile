import {ProgressCircle} from "./ProgressCircle.js";
import {ProgressController} from "./ProgressController.js";

document.addEventListener('DOMContentLoaded', init)

function init() {
  const wrapperContainer = document.getElementById('wrapper');

  const progressCircle = new ProgressCircle(wrapperContainer, {
    value: 30,
    animated: false,
    hidden: false
  });
  const controller = new ProgressController(wrapperContainer, progressCircle);

  progressCircle.setValue(75);
  progressCircle.toggleAnimated()
  progressCircle.toggleAnimated()

}