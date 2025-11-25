'use client';

import React from 'react';

export default class ClientErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Optionally log error to external service here
    if (this.props.onError) this.props.onError(error, info);
    console.error('ClientErrorBoundary caught', error, info);
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback({ error: this.state.error, reset: this.reset });
      }
      return (
        <div role="alert" className="p-4 bg-red-50 text-red-700 rounded-md">
          <div>Something went wrong.</div>
          <pre className="mt-2 text-xs text-red-700">{String(this.state.error?.message ?? 'Unknown')}</pre>
          <div className="mt-3 flex gap-2">
            <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={this.reset}>
              Retry
            </button>
            <button className="px-3 py-1 bg-white border rounded" onClick={() => this.setState({ hasError: false, error: null })}>
              Dismiss
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}