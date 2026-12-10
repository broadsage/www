import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@broadsage/ui/skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Data Display/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Skeleton> = {
  render: () => (
    <div className="space-y-2 max-w-sm">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  ),
};
