import { Component } from 'react';

/**
 * Base class for screens made from the design canvas.
 *
 * A screen keeps the designer's logic as written: `state`, `setState`,
 * React lifecycle methods and `renderVals()`, which returns the values
 * the markup reads. The subclass adds `render()` with the markup.
 */
export default class DCLogic extends Component {
  state = {};

  renderVals() {
    return {};
  }
}
