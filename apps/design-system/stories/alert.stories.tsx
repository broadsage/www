import type { Meta, StoryObj } from '@storybook/react';
import { Alert, AlertTitle, AlertDescription } from '@broadsage/ui/alert';

const meta: Meta<typeof Alert> = {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  render: () => (
    <Alert className="max-w-md">
      <AlertTitle>Design Token Sync</AlertTitle>
      <AlertDescription>
        All Broadsage apps consume @broadsage/tokens automatically.
      </AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="max-w-md">
      <AlertTitle>Action Required</AlertTitle>
      <AlertDescription>
        Please review the brand guidelines before publishing.
      </AlertDescription>
    </Alert>
  ),
};
