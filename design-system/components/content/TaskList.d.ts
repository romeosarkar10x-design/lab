import React from 'react';

export interface TaskItem { id: string; label: React.ReactNode; done?: boolean; meta?: string; indent?: boolean; }

export interface TaskListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TaskItem[];
  title?: string;
  readOnly?: boolean;
  onChange?: (state: Record<string, boolean>) => void;
}

/** Interactive checklist with progress. */
export function TaskList(props: TaskListProps): JSX.Element;
