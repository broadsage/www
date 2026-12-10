import type { Meta, StoryObj } from '@storybook/react';
import { Resizable } from '@broadsage/ui/resizable';

const meta: Meta<typeof Resizable> = {
  title: 'Layout/Resizable',
  component: Resizable,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Resizable> = {
  args: {
    left: <div className="text-sm font-medium">Sidebar</div>,
    right: <div className="text-sm opacity-80">Main Content</div>,
  },
};
