import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from '@broadsage/ui/spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Feedback/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;
export const Default: StoryObj<typeof Spinner> = {
  args: { size: 'md' },
};
