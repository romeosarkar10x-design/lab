giscus-style comment thread for blog posts — comment list with **icon reactions** + a markdown composer. A visual mock of the real giscus embed (wire to GitHub Discussions in production).

Reactions use the 8 GitHub reaction types, each rendered as a consistent stroke icon (never emoji): `+1` `-1` `laugh` `hooray` `confused` `heart` `rocket` `eyes`. The add-reaction button opens a picker of all 8.

```jsx
<CommentThread repo="romeosarkar10x/lab" comments={[
  { author: 'romeo', isAuthor: true, time: '2d ago',
    body: 'the <code>concat</code> trick is the whole game.',
    reactions: [{type:'rocket', count:5, mine:true}, {type:'+1', count:3}],
    replies: [{ author: 'sam', time: '1d ago', body: 'how do you keep it balanced?' }] },
  { author: 'ada', time: '1d ago', body: 'tried this in rust — works great.',
    reactions: [{type:'heart', count:4}] },
]} />
```

`body` accepts an HTML string or a ReactNode. `mine:true` highlights a reaction the current user applied. Threaded **replies** nest one level via `replies: [...]`; each top-level comment shows a Reply action. Pass `signedIn` to switch the CTA to "Comment". The `GH_REACTIONS` export maps each type → icon name if you need it elsewhere.
