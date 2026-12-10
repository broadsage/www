import type { Meta, StoryObj } from '@storybook/react';
import { StatCard } from '@broadsage/ui/stat-card';

const meta: Meta<typeof StatCard> = {
  title: 'Data Display/StatCard',
  component: StatCard,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof StatCard> = {
  args: {
    label: 'Active Users',
    value: '12,480',
    delta: '+14.2%',
    className: 'max-w-xs',
  },
};
