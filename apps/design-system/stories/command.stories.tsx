import type { Meta, StoryObj } from '@storybook/react';
import { Command } from '@broadsage/ui/command';

const meta: Meta<typeof Command> = {
  title: 'Navigation/Command',
  component: Command,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Command> = {
  args: {
    items: [
      { label: 'Brand Guidelines', value: 'brand', group: 'App' },
      { label: 'Design System', value: 'ds', group: 'App' },
      { label: 'Color Tokens', value: 'tokens', group: 'Docs' },
    ],
  },
};
