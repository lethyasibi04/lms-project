import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // You could log to an external service here
    // console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl bg-rose-50 p-6 text-rose-700 shadow-sm ring-1 ring-rose-100">
          <h4 className="font-semibold">Something went wrong rendering this chart.</h4>
          <p className="mt-2 text-sm">Try reloading the page or check the data source.</p>
        </div>
      );
    }

    return this.props.children;
  }
}
