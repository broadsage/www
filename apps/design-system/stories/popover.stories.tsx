import type { Meta, StoryObj } from '@storybook/react';
import { Popover } from '@broadsage/ui/popover';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Popover> = {
  title: 'Overlays/Popover',
  component: Popover,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Popover> = {
  render: () => (
    <Popover trigger={<Button variant="outline">Open Popover</Button>}>
      <p className="text-sm font-medium">Broadsage Tokens</p>
      <p className="text-xs opacity-70 mt-1">Rose-Crimson &amp; Deep Nocturne.</p>
    </Popover>
  ),
};
