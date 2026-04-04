import { Component } from 'react';

// Error boundary that never shows error UI - just logs and continues
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Just log the error but don't show error UI
    console.error('Error caught by boundary:', error);
    return { hasError: false };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error details:', error, errorInfo);
  }

  render() {
    return this.props.children;
  }
}

export default ErrorBoundary;