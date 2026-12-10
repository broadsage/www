import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@broadsage/ui/progress';

const meta: Meta<typeof Progress> = {
  title: 'Data Display/Progress',
  component: Progress,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Progress> = {
  args: { value: 68, className: 'max-w-sm' },
};
