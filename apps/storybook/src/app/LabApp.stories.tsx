import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, fn, waitFor, within } from 'storybook/test';

import { LabApp } from './LabApp.tsx';
import { parseHref } from './router.ts';

/**
 * The full lab blog, built only from `@romeosarkar10x-lab/ui`. Every story is the same app
 * started on a different route — click around: links, the sidebar trees, ⌘K and the block
 * context menu all work. Navigation is in-memory, so each story starts clean.
 */
const meta = {
  title: 'App/Lab blog',
  component: LabApp,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { onNavigate: fn() },
} satisfies Meta<typeof LabApp>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ pages */

export const Home: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(
      canvas.getByRole('heading', { level: 1, name: /a lab notebook for/ }),
    ).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'read the latest' }));
    await expect(args.onNavigate).toHaveBeenCalledWith({ page: 'post', slug: 'rope' });
    await expect(
      await canvas.findByRole('heading', { level: 1, name: 'a rope from scratch' }),
    ).toBeInTheDocument();
  },
};

export const FieldNotes: Story = {
  args: { initialRoute: { page: 'notes' } },
  play: async ({ canvas, userEvent }) => {
    const main = within(canvas.getByRole('main'));
    await userEvent.type(main.getByRole('searchbox', { name: 'Filter notes' }), 'planner');
    await expect(main.getByRole('link', { name: 'a tiny SQL query planner' })).toBeInTheDocument();
    await expect(main.queryByRole('link', { name: 'a rope from scratch' })).toBeNull();
  },
};

/** `#/tags/rust` — notes plus experiments with the tag. Tag chips are links. */
export const Tag: Story = {
  args: { initialRoute: { page: 'notes', tag: 'graphics' } },
  play: async ({ canvas, userEvent }) => {
    const main = within(canvas.getByRole('main'));
    await expect(main.getByRole('heading', { level: 1, name: '#graphics' })).toBeInTheDocument();
    await expect(main.getByRole('heading', { name: 'also in the lab' })).toBeInTheDocument();
    await userEvent.click(
      within(main.getByRole('group', { name: 'Filter by tag' })).getByRole('link', {
        name: /rust/,
      }),
    );
    await expect(await main.findByRole('heading', { level: 1, name: '#rust' })).toBeInTheDocument();
  },
};

/** The flagship post: every content and interactive primitive, plus comments. */
export const PostRope: Story = {
  args: { initialRoute: { page: 'post', slug: 'rope' } },
  play: async ({ canvas, userEvent }) => {
    const article = canvas.getByRole('article', { name: 'a rope from scratch' });
    // Right-click a paragraph → block menu → quote it in a comment.
    await fireEvent.contextMenu(within(article).getByText(/the naive move is one big/), {
      clientX: 320,
      clientY: 320,
    });
    const menu = await canvas.findByRole('menu');
    await userEvent.click(within(menu).getByRole('menuitem', { name: /quote in a comment/ }));
    await expect(canvas.getByText(/in “a rope from scratch”/)).toBeInTheDocument();
    await userEvent.type(canvas.getByRole('textbox', { name: 'Comment' }), 'nice trade-off');
    await userEvent.click(canvas.getByRole('button', { name: 'Comment' }));
    await expect(await canvas.findByText('nice trade-off')).toBeInTheDocument();
  },
};

export const PostPlanner: Story = { args: { initialRoute: { page: 'post', slug: 'planner' } } };
export const PostWasm: Story = { args: { initialRoute: { page: 'post', slug: 'wasm' } } };
export const PostWebgpu: Story = { args: { initialRoute: { page: 'post', slug: 'webgpu' } } };
export const PostRaster: Story = { args: { initialRoute: { page: 'post', slug: 'raster' } } };
export const PostLsp: Story = { args: { initialRoute: { page: 'post', slug: 'lsp' } } };

export const Lab: Story = {
  args: { initialRoute: { page: 'lab' } },
  play: async ({ canvas, userEvent }) => {
    const main = within(canvas.getByRole('main'));
    await userEvent.click(main.getByRole('button', { name: /abandoned/ }));
    await expect(main.getAllByRole('article')).toHaveLength(1);
    await expect(main.getByRole('link', { name: 'a line diff you can type into' })).toBeVisible();
  },
};

/* ------------------------------------------------------------------ experiments */

export const ExperimentLeafSize: Story = {
  args: { initialRoute: { page: 'experiment', slug: 'leaf-size' } },
  play: async ({ canvas }) => {
    const leaf = canvas.getByRole('slider', { name: 'leaf size' });
    await fireEvent.change(leaf, { target: { value: '6' } });
    await expect(canvas.getByText(/tiny leaves/)).toBeInTheDocument();
  },
};

export const ExperimentParticles: Story = {
  args: { initialRoute: { page: 'experiment', slug: 'particles' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: /particles falling/ })).toBeInTheDocument();
  },
};

export const ExperimentProbing: Story = {
  args: { initialRoute: { page: 'experiment', slug: 'probing' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /simulate linear probing/ }));
    await expect(canvas.getByText(/measured \d+\.\d+ probes\/insert/)).toBeInTheDocument();
  },
};

export const ExperimentJoinOrder: Story = {
  args: { initialRoute: { page: 'experiment', slug: 'join-order' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^C / }));
    await expect(canvas.getByText(/plan C is the cheapest order/)).toBeInTheDocument();
  },
};

export const ExperimentLiveDiff: Story = {
  args: { initialRoute: { page: 'experiment', slug: 'live-diff' } },
};

/* ------------------------------------------------------------------ builds & about */

export const Builds: Story = { args: { initialRoute: { page: 'builds' } } };

export const BuildPidgin: Story = { args: { initialRoute: { page: 'build', slug: 'pidgin' } } };

export const About: Story = {
  args: { initialRoute: { page: 'about' } },
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByRole('textbox', { name: 'email' });
    await userEvent.type(email, 'not-an-email');
    await userEvent.click(canvas.getByRole('button', { name: 'subscribe' }));
    await expect(canvas.getByText(/doesn’t look like an email/)).toBeInTheDocument();
    await userEvent.clear(email);
    await userEvent.type(email, 'ada@example.com');
    await userEvent.click(canvas.getByRole('button', { name: 'subscribe' }));
    await expect(await canvas.findByText('subscribed ada@example.com')).toBeInTheDocument();
  },
};

export const NotFound: Story = { args: { initialRoute: parseHref('#/feed.xml') } };

/* ------------------------------------------------------------------ app-wide */

/** ⌘K / Ctrl-K: search across notes, experiments, builds and pages; ↑/↓ + ↵ to open. */
export const CommandPalette: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.keyboard('{Control>}k{/Control}');
    const dialog = await canvas.findByRole('dialog', { name: 'Search the lab' });
    await userEvent.type(within(dialog).getByRole('combobox'), 'join');
    await waitFor(() =>
      expect(within(dialog).getByRole('option', { selected: true })).toHaveTextContent(
        'join order, by hand',
      ),
    );
    await userEvent.keyboard('{Enter}');
    await expect(args.onNavigate).toHaveBeenCalledWith({ page: 'experiment', slug: 'join-order' });
    await expect(canvas.queryByRole('dialog')).toBeNull();
  },
};

export const InkTheme: Story = {
  args: { initialRoute: { page: 'post', slug: 'planner' } },
  globals: { theme: 'dark' },
};
