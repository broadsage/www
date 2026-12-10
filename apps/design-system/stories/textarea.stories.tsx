import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '@broadsage/ui/textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Forms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    placeholder: 'Write your message...',
    className: 'max-w-md',
  },
};
