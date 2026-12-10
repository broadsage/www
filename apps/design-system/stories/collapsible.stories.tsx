import type { Meta, StoryObj } from '@storybook/react';
import { Collapsible } from '@broadsage/ui/collapsible';

const meta: Meta<typeof Collapsible> = {
  title: 'Layout/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Collapsible> = {
  args: {
    title: 'Advanced Options',
    defaultOpen: true,
    children: 'Configure custom Broadsage portal domains and tokens.',
    className: 'max-w-md',
  },
};
