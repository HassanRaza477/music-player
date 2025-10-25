// components/AudioErrorBoundary.tsx
'use client'
import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class AudioErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Audio playback error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg m-4">
          <h3 className="text-red-200 font-semibold">Audio Playback Error</h3>
          <p className="text-red-300 text-sm mt-1">
            There was an issue playing the audio. Please try again.
          </p>
          <button
            onClick={() => this.setState({ hasError: false, errorMessage: '' })}
            className="mt-2 px-3 py-1 bg-red-500/30 rounded text-red-200 text-sm hover:bg-red-500/40 transition-colors"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}