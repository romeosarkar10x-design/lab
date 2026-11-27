/**
 * Compile-time contract: every schema's parsed output must be directly usable as
 * the matching component's data prop. `tsc` fails if a schema and a prop type drift.
 * Never imported at runtime.
 */
import type { Comment } from '../components/feedback/CommentThread.tsx';
import type { PollProps } from '../components/interactive/Poll.tsx';
import type { SidebarSection } from '../components/navigation/SidebarNav.tsx';
import type { TreeNode } from '../components/navigation/TreeNav.tsx';
import type { BreadcrumbProps } from '../components/navigation/Breadcrumb.tsx';
import type { TableOfContentsProps } from '../components/navigation/TableOfContents.tsx';
import type { QuizProps } from '../components/interactive/Quiz.tsx';
import type { DiagramProps } from '../components/interactive/Diagram.tsx';
import type { TerminalReplayProps } from '../components/interactive/TerminalReplay.tsx';
import type { LineChartProps } from '../components/interactive/Chart.tsx';
import type {
  ChartSeries,
  CommentData,
  CrumbItem,
  DiagramGraph,
  PollData,
  QuizData,
  SidebarSectionData,
  TerminalStep,
  TocItem,
  TreeNodeData,
} from './index.ts';

export const tree = (x: TreeNodeData): TreeNode => x;
export const sidebar = (x: SidebarSectionData): SidebarSection => x;
export const comment = (x: CommentData): Comment => x;
export const pollOptions = (x: PollData['options']): PollProps['options'] => x;
export const crumbs = (x: readonly CrumbItem[]): BreadcrumbProps['items'][number][] => [...x];
export const toc = (x: readonly TocItem[]): TableOfContentsProps['items'] => x;
export const quiz = (x: QuizData['options']): QuizProps['options'] => x;
export const diagram = (x: DiagramGraph): Pick<DiagramProps, 'nodes' | 'edges'> => x;
export const terminal = (x: readonly TerminalStep[]): TerminalReplayProps['steps'] => x;
export const series = (x: readonly ChartSeries[]): LineChartProps['series'] => x;
