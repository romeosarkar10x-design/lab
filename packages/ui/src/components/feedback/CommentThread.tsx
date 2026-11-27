import { useState, type ComponentProps, type ReactNode, type Ref } from 'react';

import { cx } from '../../lib/cx.ts';
import type { TrustedHtml } from '../../lib/html.ts';
import type { CommentAnchor } from '../../schemas/anchor.ts';
import type { GitHubReactionType, Reaction } from '../../schemas/comments.ts';
import { AnchorChip } from '../content/AnchorChip.tsx';
import { Avatar } from '../core/Avatar.tsx';
import { Button } from '../core/Button.tsx';
import { Icon, type IconName } from '../core/Icon.tsx';
import { Poll, type PollOption } from '../interactive/Poll.tsx';
import './CommentThread.css';

export type { CommentAnchor } from '../../schemas/anchor.ts';
export type { GitHubReactionType, Reaction } from '../../schemas/comments.ts';

/**
 * The 8 reactions GitHub supports, each mapped to a consistent stroke icon.
 * In production these correspond to `react-icons/tb` components.
 */
export const GH_REACTIONS = [
  { type: '+1', icon: 'thumb-up', label: 'Thumbs up' },
  { type: '-1', icon: 'thumb-down', label: 'Thumbs down' },
  { type: 'laugh', icon: 'mood-smile', label: 'Laugh' },
  { type: 'hooray', icon: 'confetti', label: 'Hooray' },
  { type: 'confused', icon: 'mood-confused', label: 'Confused' },
  { type: 'heart', icon: 'heart', label: 'Heart' },
  { type: 'rocket', icon: 'rocket', label: 'Rocket' },
  { type: 'eyes', icon: 'eye', label: 'Eyes' },
] as const satisfies readonly { type: GitHubReactionType; icon: IconName; label: string }[];

const REACTION = Object.fromEntries(GH_REACTIONS.map((r) => [r.type, r])) as Record<
  GitHubReactionType,
  (typeof GH_REACTIONS)[number]
>;

export interface CommentPoll {
  readonly question: ReactNode;
  readonly options: readonly PollOption[];
  readonly multi?: boolean | undefined;
  readonly closes?: string | undefined;
}

interface CommentBase {
  readonly id: string;
  readonly author: string;
  readonly avatar?: string | undefined;
  readonly time: string;
  /** Show the "author" badge + accent ring. */
  readonly isAuthor?: boolean | undefined;
  /** Show an "op" (original poster) badge. */
  readonly op?: boolean | undefined;
  readonly reactions?: readonly Reaction[] | undefined;
  /** The spot in the post this comment points at. */
  readonly anchor?: CommentAnchor | undefined;
  /** Embedded poll (rendered compact). */
  readonly poll?: CommentPoll | undefined;
  /** Flash the bubble once (just posted). */
  readonly isNew?: boolean | undefined;
}

/** Body is either React content / plain text (safe) or explicitly trusted HTML. */
export type CommentBody =
  | { readonly body: ReactNode; readonly bodyHtml?: never }
  | { readonly bodyHtml: TrustedHtml; readonly body?: never };

export type Reply = CommentBase & CommentBody;
export type Comment = CommentBase &
  CommentBody & { readonly replies?: readonly Reply[] | undefined };

export interface CommentThreadProps extends Omit<
  ComponentProps<'section'>,
  'children' | 'onSubmit'
> {
  readonly comments: readonly Comment[];
  /** Comment count (defaults to comments + replies). */
  readonly count?: number;
  /** GitHub repo backing the discussion, `owner/name`. */
  readonly repo?: `${string}/${string}`;
  /** Swap the composer CTA to "Comment". */
  readonly signedIn?: boolean;
  /** Anchor attached to the composer ("quote in comment"). */
  readonly quote?: CommentAnchor | null;
  readonly onClearQuote?: () => void;
  /** Called with the draft text (+ attached quote) on Comment / ⌘↵. */
  readonly onSubmit?: (text: string, quote: CommentAnchor | null) => void;
  /** Click on a comment's anchor chip. */
  readonly onAnchorClick?: (anchor: CommentAnchor) => void;
  readonly composerRef?: Ref<HTMLDivElement>;
  /** Glow the composer (e.g. after "quote in comment"). */
  readonly composerHighlight?: boolean;
  readonly placeholder?: string;
}

/** Total comments including replies. */
export const countAll = (comments: readonly Comment[]): number =>
  comments.reduce((a, c) => a + 1 + (c.replies?.length ?? 0), 0);

type ComposerTab = 'write' | 'preview';

/** giscus-style comment thread with icon reactions and a markdown composer (mock). */
export function CommentThread({
  comments,
  count,
  repo = 'romeosarkar10x/lab',
  signedIn = false,
  quote = null,
  onClearQuote,
  onSubmit,
  onAnchorClick,
  composerRef,
  composerHighlight = false,
  placeholder,
  className,
  ...rest
}: CommentThreadProps) {
  const [draft, setDraft] = useState('');
  const [tab, setTab] = useState<ComposerTab>('write');
  const [pickerFor, setPickerFor] = useState<string | null>(null);
  const [replyFor, setReplyFor] = useState<string | null>(null);
  const total = count ?? countAll(comments);

  const submit = () => {
    const text = draft.trim();
    if (text === '' && quote === null) return;
    onSubmit?.(text, quote);
    setDraft('');
  };

  const reactions = (c: CommentBase) => (
    <div className="r10-comment__reacts">
      {(c.reactions ?? []).map((r) => {
        const meta = REACTION[r.type];
        return (
          <button
            className={cx('r10-react', r.mine === true && 'r10-react--on')}
            key={r.type}
            type="button"
            title={meta.label}
            aria-label={`${meta.label}: ${String(r.count)}`}
            aria-pressed={r.mine === true}
          >
            <Icon name={meta.icon} size={14} />
            {r.count}
          </button>
        );
      })}
      <div className="r10-react-add-wrap">
        <button
          className="r10-react r10-react--add"
          type="button"
          aria-label="Add reaction"
          aria-expanded={pickerFor === c.id}
          onClick={() => {
            setPickerFor(pickerFor === c.id ? null : c.id);
          }}
        >
          <Icon name="mood-smile" size={16} />
        </button>
        {pickerFor === c.id && (
          <div className="r10-react-picker" role="menu">
            {GH_REACTIONS.map((r) => (
              <button
                key={r.type}
                className="r10-react-pick"
                type="button"
                role="menuitem"
                title={r.label}
                aria-label={r.label}
                onClick={() => {
                  setPickerFor(null);
                }}
              >
                <Icon name={r.icon} size={18} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const anchorHandler = (anchor: CommentAnchor) =>
    onAnchorClick === undefined
      ? undefined
      : () => {
          onAnchorClick(anchor);
        };

  const renderComment = (c: Reply, isReply: boolean) => (
    <div className={cx('r10-comment', isReply && 'r10-comment--reply')}>
      <Avatar
        name={c.author}
        {...(c.avatar === undefined ? {} : { src: c.avatar })}
        size={isReply ? 28 : 36}
        ring={c.isAuthor === true}
      />
      <div className="r10-comment__bubble">
        <div className="r10-comment__meta">
          <span className="r10-comment__author">{c.author}</span>
          {c.isAuthor === true && <span className="r10-comment__tag">author</span>}
          {c.op === true && <span className="r10-comment__tag r10-comment__tag--op">op</span>}
          <span className="r10-comment__time">{c.time}</span>
        </div>
        {c.anchor !== undefined && (
          <div className="r10-comment__anc">
            <AnchorChip
              kind={c.anchor.kind}
              label={c.anchor.label}
              quote={c.anchor.quote}
              onClick={anchorHandler(c.anchor)}
            />
          </div>
        )}
        {c.bodyHtml === undefined ? (
          <div className="r10-comment__body">{c.body}</div>
        ) : (
          <div className="r10-comment__body" dangerouslySetInnerHTML={{ __html: c.bodyHtml }} />
        )}
        {c.poll !== undefined && (
          <div className="r10-comment__poll">
            {c.poll.multi === true ? (
              <Poll
                compact
                question={c.poll.question}
                options={c.poll.options}
                multi
                {...(c.poll.closes === undefined ? {} : { closes: c.poll.closes })}
              />
            ) : (
              <Poll
                compact
                question={c.poll.question}
                options={c.poll.options}
                {...(c.poll.closes === undefined ? {} : { closes: c.poll.closes })}
              />
            )}
          </div>
        )}
        <div className="r10-comment__foot">
          {reactions(c)}
          {!isReply && (
            <button
              className="r10-comment__reply-btn"
              type="button"
              aria-expanded={replyFor === c.id}
              onClick={() => {
                setReplyFor(replyFor === c.id ? null : c.id);
              }}
            >
              <Icon name="corner-down-left" size={14} />
              reply
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section className={cx('r10-comments', className)} {...rest}>
      <div className="r10-comments__head">
        <Icon name="message-square" size={18} />
        <span className="r10-comments__count">
          {total} {total === 1 ? 'comment' : 'comments'}
        </span>
        <span className="r10-comments__by">
          via <a href={`https://github.com/${repo}/discussions`}>giscus</a>
        </span>
      </div>

      <ul className="r10-comments__list">
        {comments.map((c) => {
          const replies = c.replies ?? [];
          const open = replyFor === c.id;
          return (
            <li
              className={cx('r10-comment-item', c.isNew === true && 'r10-comment-item--new')}
              key={c.id}
            >
              {renderComment(c, false)}
              {(replies.length > 0 || open) && (
                <ul className="r10-comments__sublist">
                  {replies.map((r) => (
                    <li key={r.id}>{renderComment(r, true)}</li>
                  ))}
                  {open && (
                    <li className="r10-reply-compose">
                      <Avatar name="you" size={28} />
                      <div className="r10-reply-compose__box">
                        <input
                          className="r10-reply-compose__input"
                          placeholder={`reply to ${c.author}…`}
                          aria-label={`Reply to ${c.author}`}
                          // Opening the reply box is an explicit user action.
                          // eslint-disable-next-line jsx-a11y/no-autofocus
                          autoFocus
                        />
                        <Button variant="primary" size="sm">
                          reply
                        </Button>
                      </div>
                    </li>
                  )}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <div
        className={cx('r10-composer', composerHighlight && 'r10-composer--hl')}
        ref={composerRef}
      >
        <div className="r10-composer__tabs" role="tablist">
          {(['write', 'preview'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              className={cx('r10-composer__tab', tab === t && 'r10-composer__tab--on')}
              onClick={() => {
                setTab(t);
              }}
            >
              {t === 'write' ? 'Write' : 'Preview'}
            </button>
          ))}
        </div>
        {quote !== null && (
          <div className="r10-composer__quote">
            <AnchorChip
              kind={quote.kind}
              label={quote.label}
              quote={quote.quote}
              onRemove={onClearQuote}
            />
          </div>
        )}
        <textarea
          className="r10-composer__area"
          value={draft}
          aria-label="Comment"
          onChange={(e) => {
            setDraft(e.target.value);
          }}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit();
          }}
          placeholder={
            placeholder ??
            (quote === null
              ? 'write a comment… signed in with your GitHub account'
              : 'say something about this…')
          }
        />
        <div className="r10-composer__foot">
          <span className="r10-composer__md">
            <Icon name="hash" size={13} />
            styled with markdown
          </span>
          <span className="r10-composer__spacer" />
          {signedIn ? (
            <Button variant="primary" size="sm" onClick={submit}>
              Comment
            </Button>
          ) : (
            <Button variant="secondary" size="sm" leadingIcon="github">
              Sign in with GitHub
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
