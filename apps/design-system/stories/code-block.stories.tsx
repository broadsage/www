import type { Meta, StoryObj } from '@storybook/react';
import { CodeBlock } from '@broadsage/ui/code-block';

const meta: Meta<typeof CodeBlock> = {
  title: 'Data Display/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
};
export default meta;
export const Terminal: StoryObj<typeof CodeBlock> = {
  args: {
    title: 'Terminal',
    language: 'bash',
    code: 'pnpm install\npnpm --filter @broadsage/design-system dev',
  },
};
