import { Component } from "react";

// If the 3D scene can't load (no WebGL, a dropped network request for the
// lazy chunk, a GPU hiccup), keep the rest of the portfolio working and just
// show the plain gradient background instead.
export default class SceneErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn("3D background disabled:", error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
