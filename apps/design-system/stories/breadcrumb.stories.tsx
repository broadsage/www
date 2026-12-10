import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb } from '@broadsage/ui/breadcrumb';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Navigation/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Breadcrumb> = {
  args: {
    items: [
      { label: 'Broadsage', href: '#' },
      { label: 'Portal', href: '#' },
      { label: 'Settings' },
    ],
  },
};
