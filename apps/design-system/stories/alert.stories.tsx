import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from '@broadsage/ui/alert';

const meta: Meta<typeof Alert> = {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Design Token Sync',
    children: 'All Broadsage apps consume @broadsage/tokens automatically.',
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Action Required',
    children: 'Please review the brand guidelines before publishing.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Build Passed',
    children: 'Storybook static bundle generated cleanly.',
  },
};
