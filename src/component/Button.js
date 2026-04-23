import React, { Component } from "react";

class Button extends Component {
  constructor() {
    super();
    this.state = { clickCount: 0 };
  }

  componentDidMount() {
    console.log("Component Mounted");
  }

  render() {
    return (
      <div>
        <p>Click count is {this.state.clickCount}</p>
        <button
          onClick={() => {
            this.setState({ clickCount: this.state.clickCount + 1 });
          }}
        >
          This is a button
        </button>
      </div>
    );
  }
}

export default Button;
