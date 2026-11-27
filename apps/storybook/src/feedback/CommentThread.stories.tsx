import {
  CommentThread,
  trustedHtml,
  type Comment,
  type CommentAnchor,
} from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';

const anchor: CommentAnchor = {
  kind: 'lines',
  label: 'rope.ts · L8–L11',
  quote: 'if (i < r.weight) {',
};

const comments: readonly Comment[] = [
  {
    id: 'c1',
    author: 'Ada Byron',
    time: '2 days ago',
    op: true,
    anchor,
    body: 'Why compare against weight and not the left subtree length directly?',
    reactions: [
      { type: '+1', count: 4, mine: true },
      { type: 'eyes', count: 1 },
    ],
    replies: [
      {
        id: 'c1r1',
        author: 'Romeo Sarkar',
        time: 'yesterday',
        isAuthor: true,
        // Trusted HTML is an explicit opt-in — a plain string would render as text.
        bodyHtml: trustedHtml(
          'They are the same thing — <code>weight</code> <em>is</em> the left length, cached.',
        ),
        reactions: [{ type: 'heart', count: 2 }],
      },
    ],
  },
  {
    id: 'c2',
    author: 'Grace H',
    time: '5 hours ago',
    body: 'Quick poll for the next post:',
    poll: {
      question: 'What next?',
      options: [
        { label: 'piece tables', votes: 7 },
        { label: 'CRDT text', votes: 11 },
      ],
    },
  },
];

const meta = {
  title: 'Feedback/CommentThread',
  component: CommentThread,
  args: { comments, onAnchorClick: fn(), onSubmit: fn() },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}>{Story()}</div>],
} satisfies Meta<typeof CommentThread>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignedOut: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('3 comments')).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: /sign in with github/i })).toBeInTheDocument();
  },
};

export const SignedIn: Story = {
  args: { signedIn: true },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Comment' }), 'Nice write-up!');
    await userEvent.click(canvas.getByRole('button', { name: 'Comment' }));
    await expect(args.onSubmit).toHaveBeenCalledWith('Nice write-up!', null);
  },
};

export const Reactions: Story = {
  play: async ({ canvas, userEvent }) => {
    const [add] = canvas.getAllByRole('button', { name: 'Add reaction' });
    if (add) await userEvent.click(add);
    await expect(canvas.getByRole('menu')).toBeInTheDocument();
    await expect(canvas.getAllByRole('menuitem')).toHaveLength(8);
  },
};

export const ReplyBox: Story = {
  play: async ({ canvas, userEvent }) => {
    const [reply] = canvas.getAllByRole('button', { name: 'reply' });
    if (reply) await userEvent.click(reply);
    await expect(canvas.getByRole('textbox', { name: 'Reply to Ada Byron' })).toHaveFocus();
  },
};

/** "Quote in comment": an anchor attached to the composer, removable. */
export const QuotedComposer: Story = {
  render: function Render(args) {
    const [quote, setQuote] = useState<CommentAnchor | null>(anchor);
    return (
      <CommentThread
        {...args}
        signedIn
        quote={quote}
        composerHighlight={quote !== null}
        onClearQuote={() => {
          setQuote(null);
        }}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove reference' }));
    await expect(
      canvas.queryByRole('button', { name: 'Remove reference' }),
    ).not.toBeInTheDocument();
  },
};

export const Empty: Story = { args: { comments: [] } };
