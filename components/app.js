import {ProgressWrapper} from "./ProgressWrapper.js";

document.addEventListener('DOMContentLoaded', init)

function init() {
  const wrapperContainer = document.getElementById('app');
  // new ProgressController({
  //   container: wrapperContainer,
  //   options:  {
  //     styles: {
  //       fontFamily: 'inherit',
  //       fontSize: 'inherit',
  //       fontWeight: 'inherit',
  //     }
  //   }});

  new ProgressWrapper(
    wrapperContainer,
    {
      state: {
        value: 89
      },
      styles: {
        fontFamily: 'inherit',
        fontSize: 'inherit',
        fontWeight: 'inherit',
      }
    });
  }