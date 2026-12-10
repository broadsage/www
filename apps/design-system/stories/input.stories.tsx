import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@broadsage/ui/input';

const meta: Meta<typeof Input> = {
  title: 'Primitives/Input',
  component: Input,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: 'Search Broadsage components...',
    className: 'max-w-sm',
  },
};
