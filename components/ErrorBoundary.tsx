"use client";

import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  name?: string;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error) {
    // In production you'd send this to Sentry / Datadog
    if (process.env.NODE_ENV === "development") {
      console.error(`[ErrorBoundary: ${this.props.name ?? "unknown"}]`, error);
    }
  }

  render() {
    if (this.state.hasError) {
      // Silent fail — don't break the rest of the page
      return null;
    }
    return this.props.children;
  }
}
