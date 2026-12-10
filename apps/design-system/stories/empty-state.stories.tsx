import type { Meta, StoryObj } from '@storybook/react';
import { Inbox } from 'lucide-react';
import { EmptyState } from '@broadsage/ui/empty-state';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof EmptyState> = {
  title: 'Feedback/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof EmptyState> = {
  args: {
    icon: <Inbox className="h-6 w-6" />,
    title: 'No projects yet',
    description: 'Create your first Broadsage portal project to get started.',
    action: <Button variant="primary">Create Project</Button>,
  },
};
