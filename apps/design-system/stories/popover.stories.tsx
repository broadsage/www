import type { Meta, StoryObj } from '@storybook/react';
import { Popover, PopoverTrigger, PopoverContent } from '@broadsage/ui/popover';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Popover> = {
  title: 'Overlays/Popover',
  component: Popover,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Popover> = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <p className="text-sm font-medium">Broadsage Tokens</p>
        <p className="text-xs opacity-70 mt-1">Rose-Crimson &amp; Obsidian Charcoal.</p>
      </PopoverContent>
    </Popover>
  ),
};
