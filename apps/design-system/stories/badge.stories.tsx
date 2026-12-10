import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@broadsage/ui/badge';

const meta: Meta<typeof Badge> = {
  title: 'Primitives/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'crimson', 'nocturne', 'outline'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Crimson: Story = {
  args: { variant: 'crimson', children: 'v1.3.0' },
};

export const Nocturne: Story = {
  args: { variant: 'nocturne', children: 'Broadsage OS' },
};

export const Default: Story = {
  args: { variant: 'default', children: 'Neutral' },
};
