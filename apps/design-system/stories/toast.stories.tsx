import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from '@broadsage/ui/toast';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
  tags: ['autodocs'],
};
export default meta;
export const Success: StoryObj<typeof Toast> = {
  args: {
    variant: 'success',
    title: 'Saved',
    description: 'Your Broadsage portal settings have been updated.',
  },
};
