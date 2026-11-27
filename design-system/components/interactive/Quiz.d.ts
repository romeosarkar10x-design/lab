import React from 'react';

export interface QuizOption { label: React.ReactNode; correct?: boolean; why?: React.ReactNode; }

export interface QuizProps extends React.HTMLAttributes<HTMLDivElement> {
  question: React.ReactNode;
  options: QuizOption[];
  /** Fallback explanation when the picked option has no `why`. */
  explanation?: React.ReactNode;
  label?: string;
}

/** Single-answer check-yourself question with per-option explanations. */
export function Quiz(props: QuizProps): JSX.Element;
