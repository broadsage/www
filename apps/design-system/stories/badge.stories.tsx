import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@broadsage/ui/badge';

const meta: Meta<typeof Badge> = {
  title: 'Primitives/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { variant: 'default', children: 'v1.3.0' },
};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Broadsage OS' },
};

export const Outline: Story = {
  args: { variant: 'outline', children: 'Outline' },
};
