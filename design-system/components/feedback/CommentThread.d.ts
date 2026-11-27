import React from 'react';

export type GitHubReactionType =
  | '+1' | '-1' | 'laugh' | 'hooray' | 'confused' | 'heart' | 'rocket' | 'eyes';

export interface Reaction {
  /** GitHub reaction key — rendered as a consistent stroke icon (no emoji). */
  type: GitHubReactionType;
  count: number;
  /** Whether the current user applied this reaction (highlighted). */
  mine?: boolean;
}

export interface Comment {
  author: string;
  avatar?: string;
  time: string;
  /** Comment HTML string (rendered) or ReactNode. */
  body: React.ReactNode;
  /** Show the "author" badge + accent ring. */
  isAuthor?: boolean;
  /** Show an "op" (original poster) badge. */
  op?: boolean;
  reactions?: Reaction[];
  /** Threaded replies — nests one level. */
  replies?: Comment[];
  /** The spot in the post this comment points at (code lines, highlight, block…). */
  anchor?: CommentAnchor;
  /** Embedded poll (rendered compact). */
  poll?: { question: React.ReactNode; options: { label: React.ReactNode; votes?: number }[]; multi?: boolean; closes?: string };
  id?: string;
  /** Flash the bubble once (just posted). */
  isNew?: boolean;
}

export interface CommentAnchor {
  kind: 'lines' | 'text' | 'block' | 'heading' | 'row' | 'figure';
  label: string;
  quote?: string;
  /** URL hash that resolves to the spot, e.g. "#a=b-split:L8-11". */
  hash?: string;
}

export interface CommentThreadProps extends React.HTMLAttributes<HTMLElement> {
  comments?: Comment[];
  /** Comment count (defaults to comments.length). */
  count?: number;
  /** GitHub repo backing the discussion. */
  repo?: string;
  /** Swap the composer CTA to "Comment". */
  signedIn?: boolean;
  /** Anchor attached to the composer ("quote in comment"). */
  quote?: CommentAnchor | null;
  onClearQuote?: () => void;
  /** Called with the draft text (+ attached quote) on Comment / ⌘↵. */
  onSubmit?: (text: string, quote?: CommentAnchor | null) => void;
  /** Click on a comment's anchor chip. */
  onAnchorClick?: (anchor: CommentAnchor) => void;
  composerRef?: React.Ref<HTMLDivElement>;
  /** Glow the composer (e.g. after "quote in comment"). */
  composerHighlight?: boolean;
  placeholder?: string;
}

/** giscus-style comment thread with icon reactions and a markdown composer (mock). */
export function CommentThread(props: CommentThreadProps): JSX.Element;

/** The 8 supported GitHub reactions, each with its icon name + label. */
export declare const GH_REACTIONS: { type: GitHubReactionType; icon: string; label: string }[];
