import React from 'react';
import { Icon } from '../core/Icon';
import { Avatar } from '../core/Avatar';
import { Button } from '../core/Button';
import { AnchorChip } from '../content/AnchorChip';
import { Poll } from '../interactive/Poll';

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
];
const REACTION_BY_TYPE = Object.fromEntries(GH_REACTIONS.map((r) => [r.type, r]));

const CSS = `
.r10-comments{font-family:var(--font-sans);}
.r10-comments__head{display:flex;align-items:center;gap:9px;padding-bottom:14px;
  border-bottom:1px solid var(--border);margin-bottom:18px;color:var(--text);}
.r10-comments__count{font-family:var(--font-display);font-weight:600;font-size:16px;}
.r10-comments__by{margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-comments__by a{color:var(--accent-fg);text-decoration:none;}
.r10-comments__list{list-style:none;margin:0 0 20px;padding:0;display:flex;flex-direction:column;gap:18px;}
.r10-comment-item{list-style:none;}
.r10-comment{display:flex;gap:12px;}
.r10-comment__bubble{flex:1;min-width:0;border:1px solid var(--border);border-radius:var(--radius-md);
  background:var(--surface);overflow:hidden;}
.r10-comment__meta{display:flex;align-items:center;gap:8px;padding:9px 14px;background:var(--surface-sunken);
  border-bottom:1px solid var(--border);font-size:13px;}
.r10-comment__author{font-weight:600;color:var(--text);}
.r10-comment__tag{font-family:var(--font-mono);font-size:9px;text-transform:uppercase;letter-spacing:.1em;
  color:var(--accent-fg);border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);
  padding:1px 5px;border-radius:var(--radius-xs);}
.r10-comment__tag--op{color:var(--info);border-color:color-mix(in srgb,var(--info) 40%,transparent);}
.r10-comment__time{margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--text-faint);}
.r10-comment__body{padding:13px 14px;font-size:14.5px;line-height:1.6;color:var(--text);}
.r10-comment__body code{font-family:var(--font-mono);font-size:.85em;background:var(--surface-sunken);
  padding:.1em .35em;border-radius:var(--radius-xs);color:var(--accent-fg);}
.r10-comment__foot{display:flex;align-items:center;gap:6px;padding:0 12px 11px 14px;flex-wrap:wrap;}
.r10-comment__reacts{display:flex;gap:6px;flex-wrap:wrap;}
.r10-comment__reply-btn{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;font-size:12px;
  margin-left:auto;border:1px solid transparent;border-radius:var(--radius-full);background:transparent;
  color:var(--text-subtle);cursor:pointer;font-family:var(--font-mono);
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-comment__reply-btn:hover{background:var(--surface-sunken);color:var(--text);}
.r10-react{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 9px;font-size:12px;
  border:1px solid var(--border);border-radius:var(--radius-full);background:var(--surface-sunken);
  color:var(--text-muted);cursor:pointer;font-family:var(--font-mono);
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-react .r10-icon{color:var(--text-subtle);}
.r10-react:hover{border-color:var(--accent);background:var(--accent-wash);color:var(--text);}
.r10-react:hover .r10-icon{color:var(--accent-fg);}
.r10-react--on{border-color:var(--accent);background:var(--accent-wash);color:var(--accent-fg);}
.r10-react--on .r10-icon{color:var(--accent-fg);}
.r10-react--add{color:var(--text-faint);padding:0 9px;}
.r10-react-add-wrap{position:relative;display:inline-flex;}
.r10-react-picker{position:absolute;left:0;bottom:calc(100% + 7px);z-index:var(--z-overlay);display:flex;gap:2px;
  padding:5px;background:var(--surface-raised);border:1px solid var(--border-strong);border-radius:var(--radius-full);
  box-shadow:var(--shadow-md);animation:r10-react-pop var(--dur-2) var(--ease);}
@keyframes r10-react-pop{from{opacity:0;transform:translateY(4px) scale(.96)}to{opacity:1;transform:none}}
.r10-react-pick{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border:none;
  background:transparent;border-radius:var(--radius-full);cursor:pointer;color:var(--text-muted);
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease),transform var(--dur-1) var(--ease);}
.r10-react-pick:hover{background:var(--accent-wash);color:var(--accent-fg);transform:scale(1.15);}
.r10-comments__sublist{list-style:none;margin:12px 0 0 17px;padding:14px 0 0 24px;display:flex;
  flex-direction:column;gap:14px;border-left:2px solid var(--border);}
.r10-comments__sublist > li{list-style:none;}
.r10-comment--reply .r10-comment__body{padding:11px 14px;font-size:14px;}
.r10-reply-compose{display:flex;gap:10px;align-items:center;}
.r10-reply-compose__box{flex:1;display:flex;gap:8px;align-items:center;border:1px solid var(--border-strong);
  border-radius:var(--radius-md);background:var(--surface);padding:5px 5px 5px 12px;}
.r10-reply-compose__input{flex:1;border:none;outline:none;background:transparent;font-family:var(--font-sans);
  font-size:13.5px;color:var(--text);}
.r10-reply-compose__input::placeholder{color:var(--text-faint);}
.r10-composer{border:1px solid var(--border-strong);border-radius:var(--radius-md);background:var(--surface);overflow:hidden;}
.r10-composer__tabs{display:flex;gap:2px;padding:8px 8px 0;border-bottom:1px solid var(--border);background:var(--surface-sunken);}
.r10-composer__tab{font-family:var(--font-mono);font-size:12px;padding:7px 12px;border:none;background:transparent;
  color:var(--text-subtle);cursor:pointer;border-radius:var(--radius-sm) var(--radius-sm) 0 0;border-bottom:2px solid transparent;margin-bottom:-1px;}
.r10-composer__tab--on{color:var(--text);background:var(--surface);border-bottom-color:var(--accent);}
.r10-composer__area{width:100%;border:none;outline:none;resize:vertical;min-height:84px;padding:13px 14px;
  font-family:var(--font-sans);font-size:14.5px;line-height:1.6;color:var(--text);background:var(--surface);box-sizing:border-box;}
.r10-composer__area::placeholder{color:var(--text-faint);}
.r10-composer__foot{display:flex;align-items:center;gap:12px;padding:10px 12px;border-top:1px solid var(--border);background:var(--surface-sunken);}
.r10-comment__anc{padding:12px 14px 0;}
.r10-comment__poll{padding:0 14px 12px;}
.r10-composer__quote{padding:12px 12px 0;background:var(--surface);}
.r10-composer--hl{box-shadow:0 0 0 3px var(--accent-wash);border-color:var(--accent-line);transition:box-shadow var(--dur-3) var(--ease);}
.r10-comment-item--new > .r10-comment .r10-comment__bubble{animation:r10-cnew 1.6s var(--ease);}
@keyframes r10-cnew{0%{box-shadow:0 0 0 3px var(--accent)}100%{box-shadow:0 0 0 0 transparent}}
.r10-composer__md{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-composer__foot .r10-composer__spacer{margin-left:auto;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-comments-css')) {
  const s = document.createElement('style'); s.id = 'r10-comments-css'; s.textContent = CSS; document.head.appendChild(s);
}

function countAll(comments) {
  return comments.reduce((a, c) => a + 1 + ((c.replies && c.replies.length) || 0), 0);
}

/**
 * giscus-style comment thread (mock). `comments`: [{author, avatar?, time, body,
 * isAuthor?, op?, reactions?:[{type,count,mine?}], replies?:[...]}].
 * `type` is a GitHub reaction key ('+1' '-1' 'laugh' 'hooray' 'confused' 'heart'
 * 'rocket' 'eyes'). `replies` nests one level (threaded).
 */
export function CommentThread({
  comments = [], count, repo = 'romeosarkar10x/lab', signedIn = false,
  quote, onClearQuote, onSubmit, onAnchorClick, composerRef, composerHighlight = false, placeholder,
  className = '', ...rest
}) {
  const [draft, setDraft] = React.useState('');
  const submit = () => { if (!draft.trim() && !quote) return; onSubmit && onSubmit(draft.trim(), quote); setDraft(''); };
  const [tab, setTab] = React.useState('write');
  const [pickerFor, setPickerFor] = React.useState(null);
  const [replyFor, setReplyFor] = React.useState(null);
  const total = count != null ? count : countAll(comments);

  const reacts = (c, key) => (
    <div className="r10-comment__reacts">
      {(c.reactions || []).map((r, ri) => {
        const meta = REACTION_BY_TYPE[r.type] || REACTION_BY_TYPE.heart;
        return (
          <button className={['r10-react', r.mine && 'r10-react--on'].filter(Boolean).join(' ')} key={ri} type="button" title={meta.label}>
            <Icon name={meta.icon} size={14} />{r.count}
          </button>
        );
      })}
      <div className="r10-react-add-wrap">
        <button className="r10-react r10-react--add" type="button" aria-label="Add reaction"
          aria-expanded={pickerFor === key} onClick={() => setPickerFor(pickerFor === key ? null : key)}>
          <Icon name="mood-smile" size={16} />
        </button>
        {pickerFor === key && (
          <div className="r10-react-picker" role="menu">
            {GH_REACTIONS.map((r) => (
              <button key={r.type} className="r10-react-pick" type="button" title={r.label} aria-label={r.label} onClick={() => setPickerFor(null)}>
                <Icon name={r.icon} size={18} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderComment = (c, key, isReply) => (
    <div className={'r10-comment' + (isReply ? ' r10-comment--reply' : '')}>
      <Avatar name={c.author} src={c.avatar} size={isReply ? 28 : 36} ring={c.isAuthor} />
      <div className="r10-comment__bubble">
        <div className="r10-comment__meta">
          <span className="r10-comment__author">{c.author}</span>
          {c.isAuthor && <span className="r10-comment__tag">author</span>}
          {c.op && <span className="r10-comment__tag r10-comment__tag--op">op</span>}
          <span className="r10-comment__time">{c.time}</span>
        </div>
        {c.anchor && (
          <div className="r10-comment__anc">
            <AnchorChip kind={c.anchor.kind} label={c.anchor.label} quote={c.anchor.quote} onClick={onAnchorClick ? () => onAnchorClick(c.anchor) : undefined} />
          </div>
        )}
        <div className="r10-comment__body" dangerouslySetInnerHTML={typeof c.body === 'string' ? { __html: c.body } : undefined}>
          {typeof c.body === 'string' ? undefined : c.body}
        </div>
        {c.poll && <div className="r10-comment__poll"><Poll compact {...c.poll} /></div>}
        <div className="r10-comment__foot">
          {reacts(c, key)}
          {!isReply && (
            <button className="r10-comment__reply-btn" type="button" aria-expanded={replyFor === key}
              onClick={() => setReplyFor(replyFor === key ? null : key)}>
              <Icon name="corner-down-left" size={14} />reply
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section className={['r10-comments', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-comments__head">
        <Icon name="message-square" size={18} />
        <span className="r10-comments__count">{total} {total === 1 ? 'comment' : 'comments'}</span>
        <span className="r10-comments__by">via <a href={`https://github.com/${repo}/discussions`}>giscus</a></span>
      </div>

      <ul className="r10-comments__list">
        {comments.map((c, i) => {
          const hasReplies = c.replies && c.replies.length > 0;
          const open = replyFor === String(i);
          return (
            <li className={'r10-comment-item' + (c.isNew ? ' r10-comment-item--new' : '')} key={c.id || i}>
              {renderComment(c, String(i), false)}
              {(hasReplies || open) && (
                <ul className="r10-comments__sublist">
                  {(c.replies || []).map((r, ri) => (
                    <li key={ri}>{renderComment(r, i + '-' + ri, true)}</li>
                  ))}
                  {open && (
                    <li className="r10-reply-compose">
                      <Avatar name="you" size={28} />
                      <div className="r10-reply-compose__box">
                        <input className="r10-reply-compose__input" placeholder={`reply to ${c.author}…`} autoFocus />
                        <Button variant="primary" size="sm">reply</Button>
                      </div>
                    </li>
                  )}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <div className={'r10-composer' + (composerHighlight ? ' r10-composer--hl' : '')} ref={composerRef}>
        <div className="r10-composer__tabs">
          <button className={['r10-composer__tab', tab === 'write' && 'r10-composer__tab--on'].filter(Boolean).join(' ')} onClick={() => setTab('write')}>Write</button>
          <button className={['r10-composer__tab', tab === 'preview' && 'r10-composer__tab--on'].filter(Boolean).join(' ')} onClick={() => setTab('preview')}>Preview</button>
        </div>
        {quote && (
          <div className="r10-composer__quote">
            <AnchorChip kind={quote.kind} label={quote.label} quote={quote.quote} onRemove={onClearQuote} />
          </div>
        )}
        <textarea className="r10-composer__area" value={draft} onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit(); }}
          placeholder={placeholder || (quote ? 'say something about this…' : 'write a comment… signed in with your GitHub account')} />
        <div className="r10-composer__foot">
          <span className="r10-composer__md"><Icon name="hash" size={13} />styled with markdown</span>
          <span className="r10-composer__spacer" />
          <Button variant={signedIn ? 'primary' : 'secondary'} leadingIcon={signedIn ? undefined : 'github'} size="sm" onClick={signedIn ? submit : undefined}>
            {signedIn ? 'Comment' : 'Sign in with GitHub'}
          </Button>
        </div>
      </div>
    </section>
  );
}
