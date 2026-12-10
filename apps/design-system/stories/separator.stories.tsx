import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from '@broadsage/ui/separator';

const meta: Meta<typeof Separator> = {
  title: 'Layout/Separator',
  component: Separator,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Separator>;

export const Horizontal: Story = {
  render: () => (
    <div className="max-w-md space-y-3 text-sm">
      <div>Broadsage Brand</div>
      <Separator />
      <div className="opacity-70">Design System</div>
    </div>
  ),
};
