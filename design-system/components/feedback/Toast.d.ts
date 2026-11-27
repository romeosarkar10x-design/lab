import React from 'react';

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  message: React.ReactNode;
  /** Mono detail after the message, e.g. the copied URL fragment. */
  detail?: string;
  icon?: string;
  action?: string;
  onAction?: () => void;
  onClose?: () => void;
  /** Auto-dismiss ms; 0 keeps it. Default 4000. */
  duration?: number;
  /** Render in flow (for showcases) instead of fixed bottom-center. */
  inline?: boolean;
}

/** Transient confirmation with optional action. */
export function Toast(props: ToastProps): JSX.Element;
